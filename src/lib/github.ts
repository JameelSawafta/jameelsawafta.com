import raw from '../data/github.json';
import { featured, hiddenRepos, moreReposCount } from '../content/site';

export interface Repo {
  fullName: string;
  name: string;
  description: string | null;
  url: string;
  homepage: string | null;
  language: string | null;
  stars: number;
  forks: number;
  fork: boolean;
  archived: boolean;
  pushedAt: string;
  topics: string[];
}

export interface PullRequest {
  repo: string;
  number: number;
  title: string;
  url: string;
  createdAt: string;
  mergedAt: string | null;
  state: 'merged' | 'open';
}

export interface ContributionDay {
  date: string;
  count: number;
  level: number;
}

export interface GitHubData {
  fetchedAt: string | null;
  repos: Repo[];
  pinned: string[];
  pullRequests: PullRequest[];
  contributions: { total: number; weeks: ContributionDay[][] } | null;
}

export const github = raw as unknown as GitHubData;

const byName = new Map(github.repos.map((r) => [r.fullName.toLowerCase(), r]));

export const findRepo = (fullName: string): Repo | undefined => byName.get(fullName.toLowerCase());

/** Other public repositories: pinned ones first, then most recently pushed. */
export function moreRepos(): Repo[] {
  const skip = new Set([...featured.map((f) => f.repo), ...hiddenRepos].map((n) => n.toLowerCase()));
  const pinned = github.pinned.map((n) => n.toLowerCase());
  const rank = (r: Repo) => {
    const i = pinned.indexOf(r.fullName.toLowerCase());
    return i === -1 ? Infinity : i;
  };
  return github.repos
    .filter((r) => !r.fork && !r.archived && !skip.has(r.fullName.toLowerCase()))
    .sort((a, b) => rank(a) - rank(b) || b.pushedAt.localeCompare(a.pushedAt))
    .slice(0, moreReposCount);
}

/** GitHub's linguist colors for the languages that appear on this profile. */
const languageColors: Record<string, string> = {
  Rust: '#dea584',
  'C#': '#178600',
  C: '#555555',
  Go: '#00ADD8',
  Kotlin: '#A97BFF',
  Python: '#3572A5',
  Java: '#b07219',
  Dart: '#00B4AB',
  'Jupyter Notebook': '#DA5B0B',
  TypeScript: '#3178c6',
  JavaScript: '#f1e05a',
  PLpgSQL: '#336790',
  Shell: '#89e051',
  HTML: '#e34c26',
};

export const languageColor = (lang: string | null) => (lang && languageColors[lang]) || '#8b949e';

export function formatDate(
  iso: string,
  locale: string,
  opts: Intl.DateTimeFormatOptions = { month: 'short', year: 'numeric' },
) {
  return new Intl.DateTimeFormat(locale, { timeZone: 'UTC', ...opts }).format(new Date(iso));
}
