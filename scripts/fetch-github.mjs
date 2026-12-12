#!/usr/bin/env node
/**
 * Fetches public GitHub data at build time and writes src/data/github.json.
 *
 * - Repositories, featured repos and pull requests use the REST API (works without a token).
 * - Pinned repositories and the contribution calendar need GraphQL, which requires a token.
 *   In GitHub Actions the built-in GITHUB_TOKEN is used; locally, set GITHUB_TOKEN or GH_TOKEN
 *   (for example `GH_TOKEN=$(gh auth token) npm run build`). Without one those parts are skipped.
 *
 * Flags:
 *   --if-missing   do nothing when src/data/github.json already exists (used by `npm run dev`).
 *
 * In CI (CI=true) any failure exits non-zero so a broken fetch never deploys an empty site.
 * Locally a failure keeps the previous file, or writes an empty skeleton if there is none.
 */
import { existsSync } from 'node:fs';
import { mkdir, readFile, writeFile } from 'node:fs/promises';
import { dirname, resolve } from 'node:path';
import { fileURLToPath } from 'node:url';
import { featured, openSource, profile } from '../src/content/site.ts';

const root = resolve(dirname(fileURLToPath(import.meta.url)), '..');
const outFile = resolve(root, 'src/data/github.json');
const user = profile.github;
const token = process.env.GITHUB_TOKEN || process.env.GH_TOKEN || '';
const strict = process.env.CI === 'true';

if (process.argv.includes('--if-missing') && existsSync(outFile)) {
  console.log('[github] using existing src/data/github.json');
  process.exit(0);
}

const headers = {
  Accept: 'application/vnd.github+json',
  'X-GitHub-Api-Version': '2022-11-28',
  'User-Agent': 'personal-site-build',
  ...(token ? { Authorization: `Bearer ${token}` } : {}),
};

async function rest(path) {
  const res = await fetch(`https://api.github.com${path}`, { headers });
  if (!res.ok) throw new Error(`GET ${path} -> ${res.status} ${await res.text()}`);
  return res.json();
}

async function graphql(query, variables) {
  const res = await fetch('https://api.github.com/graphql', {
    method: 'POST',
    headers: { ...headers, 'Content-Type': 'application/json' },
    body: JSON.stringify({ query, variables }),
  });
  const body = await res.json();
  if (!res.ok || body.errors) throw new Error(`GraphQL -> ${res.status} ${JSON.stringify(body.errors ?? body)}`);
  return body.data;
}

const toRepo = (r) => ({
  fullName: r.full_name,
  name: r.name,
  description: r.description,
  url: r.html_url,
  homepage: r.homepage || null,
  language: r.language,
  stars: r.stargazers_count,
  forks: r.forks_count,
  fork: r.fork,
  archived: r.archived,
  pushedAt: r.pushed_at,
  topics: r.topics ?? [],
});

const LEVELS = { NONE: 0, FIRST_QUARTILE: 1, SECOND_QUARTILE: 2, THIRD_QUARTILE: 3, FOURTH_QUARTILE: 4 };

async function fetchAll() {
  const [account, ownRepos] = await Promise.all([
    rest(`/users/${user}`),
    rest(`/users/${user}/repos?per_page=100&type=owner&sort=pushed`),
  ]);

  const repos = new Map(ownRepos.map((r) => [r.full_name.toLowerCase(), toRepo(r)]));

  // Featured repositories that live outside the user's account (e.g. an organization).
  for (const { repo } of featured) {
    if (!repos.has(repo.toLowerCase())) repos.set(repo.toLowerCase(), toRepo(await rest(`/repos/${repo}`)));
  }

  // Pull requests to the open-source projects listed in site.ts.
  const q = [`author:${user}`, 'type:pr', ...openSource.gpui.repos.map((r) => `repo:${r}`)].join(' ');
  const search = await rest(`/search/issues?q=${encodeURIComponent(q)}&sort=created&order=desc&per_page=100`);
  const pullRequests = search.items
    .map((i) => ({
      repo: i.repository_url.split('/repos/')[1],
      number: i.number,
      title: i.title,
      url: i.html_url,
      createdAt: i.created_at,
      mergedAt: i.pull_request?.merged_at ?? null,
      state: i.pull_request?.merged_at ? 'merged' : i.state, // merged | open | closed
    }))
    .filter((pr) => pr.state !== 'closed');

  let pinned = [];
  let contributions = null;
  if (token) {
    // GraphQL extras are optional: if the token cannot read them, build without them.
    const data = await graphql(
      `
        query ($login: String!) {
          user(login: $login) {
            pinnedItems(first: 6, types: REPOSITORY) {
              nodes {
                ... on Repository {
                  nameWithOwner
                }
              }
            }
            contributionsCollection {
              contributionCalendar {
                totalContributions
                weeks {
                  contributionDays {
                    date
                    contributionCount
                    contributionLevel
                  }
                }
              }
            }
          }
        }
      `,
      { login: user },
    ).catch((err) => {
      console.warn(`[github] GraphQL unavailable, skipping pinned and contributions: ${err.message}`);
      return null;
    });
    if (data) {
      pinned = data.user.pinnedItems.nodes.map((n) => n.nameWithOwner);
      const cal = data.user.contributionsCollection.contributionCalendar;
      contributions = {
        total: cal.totalContributions,
        weeks: cal.weeks.map((w) =>
          w.contributionDays.map((d) => ({
            date: d.date,
            count: d.contributionCount,
            level: LEVELS[d.contributionLevel] ?? 0,
          })),
        ),
      };
    }
  } else {
    console.warn('[github] no token: skipping pinned repositories and contribution calendar');
  }

  return {
    fetchedAt: new Date().toISOString(),
    user: { login: account.login, followers: account.followers, publicRepos: account.public_repos },
    repos: [...repos.values()],
    pinned,
    pullRequests,
    contributions,
  };
}

const empty = { fetchedAt: null, user: null, repos: [], pinned: [], pullRequests: [], contributions: null };

try {
  const data = await fetchAll();
  await mkdir(dirname(outFile), { recursive: true });
  await writeFile(outFile, JSON.stringify(data, null, 2) + '\n');
  console.log(
    `[github] ${data.repos.length} repos, ${data.pullRequests.length} PRs, ${data.pinned.length} pinned, ` +
      `contributions: ${data.contributions ? data.contributions.total : 'skipped'}`,
  );
} catch (err) {
  console.error(`[github] fetch failed: ${err.message}`);
  if (strict) process.exit(1);
  if (existsSync(outFile)) {
    JSON.parse(await readFile(outFile, 'utf8'));
    console.warn('[github] keeping the previous src/data/github.json');
  } else {
    await mkdir(dirname(outFile), { recursive: true });
    await writeFile(outFile, JSON.stringify(empty, null, 2) + '\n');
    console.warn('[github] wrote an empty src/data/github.json');
  }
}
