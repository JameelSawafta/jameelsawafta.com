/**
 * Plain-text version of the site for terminals. The Worker serves it when curl, wget or
 * HTTPie ask for "/", so `curl jameelsawafta.com` prints this instead of HTML.
 * Built at build time from the same content as the site; English only.
 */
import type { APIRoute } from 'astro';
import { featured, neofetch, openSource, profile } from '../content/site';
import { github } from '../lib/github';
import { archLogo } from '../lib/archLogo';

const WIDTH = 78;
const esc = (code: string) => (text: string) => `\x1b[${code}m${text}\x1b[0m`;
const bold = esc('1');
const dim = esc('2');
const green = esc('1;32');
const cyan = esc('1;36');
const blue = esc('4;34');

/** Word-wrap `text` to WIDTH columns: every line indented by `indent`, lines after the first by `hang` more. */
function wrap(text: string, indent = 2, hang = 0): string {
  const lines: string[] = [];
  let current = '';
  for (const word of text.split(/\s+/)) {
    const lineIndent = indent + (lines.length ? hang : 0);
    if (current && lineIndent + current.length + 1 + word.length > WIDTH) {
      lines.push(current);
      current = word;
    } else current = current ? `${current} ${word}` : word;
  }
  if (current) lines.push(current);
  return lines.map((l, i) => ' '.repeat(indent + (i ? hang : 0)) + l).join('\n');
}

const heading = (title: string) =>
  `\n${green(`── ${title} `)}${dim('─'.repeat(Math.max(0, WIDTH - title.length - 4)))}`;

function neofetchBlock(): string {
  const logo = archLogo.split('\n');
  const logoWidth = Math.max(...logo.map((l) => l.length)) + 4;
  const title = `${neofetch.user}@${neofetch.host}`;
  const info = [
    `${green(neofetch.user)}@${green(neofetch.host)}`,
    '-'.repeat(title.length),
    ...neofetch.rows.map(([k, v]) => `${green(`${k}:`)} ${v}`),
    '',
    [41, 42, 43, 44, 45, 46, 47].map((c) => `\x1b[${c}m   \x1b[0m`).join(''),
  ];
  const rows = Math.max(logo.length, info.length);
  const out: string[] = [];
  for (let i = 0; i < rows; i++) {
    const art = (logo[i] ?? '').padEnd(logoWidth);
    out.push(info[i] ? (art.trim() ? cyan(art) : art) + info[i] : art.trim() ? cyan(art.trimEnd()) : '');
  }
  return out.join('\n');
}

function render(): string {
  const site = 'https://jameelsawafta.com';
  const parts: string[] = [];
  parts.push('', neofetchBlock(), '');
  parts.push(`  ${bold(profile.name.en)}`);
  parts.push(`  ${green(profile.role.en)}`);
  parts.push(wrap(profile.tagline.en));

  parts.push(heading('Open source'));
  parts.push(`  ${bold('GPUI')} ${dim(`· ${openSource.gpui.org} · ${openSource.gpui.role.en}`)}`);
  parts.push(wrap(openSource.gpui.description.en, 4));
  for (const pr of github.pullRequests) {
    parts.push(wrap(`${pr.state === 'merged' ? '✓' : '○'} ${pr.title} (#${pr.number})`, 4, 2));
  }
  parts.push('');
  parts.push(`  ${bold(openSource.dwm.title.en)} ${dim(`· ${openSource.dwm.role.en}`)}`);
  for (const p of openSource.dwm.patches) {
    parts.push(`    ${bold(p.name)}`, wrap(p.description.en, 6));
  }

  parts.push(heading('Projects'));
  featured.forEach((p, i) => {
    if (i) parts.push('');
    parts.push(`  ${bold(p.title)} ${dim(`[${p.tags.join(', ')}]`)}`);
    parts.push(wrap(p.description.en, 4));
    parts.push(`    ${blue(`https://github.com/${p.repo}`)}`);
  });

  parts.push(heading('Contact'));
  parts.push(`  ${green('email   ')} ${profile.email}`);
  parts.push(`  ${green('github  ')} ${profile.links.github}`);
  parts.push(`  ${green('linkedin')} ${profile.links.linkedin}`);
  parts.push(`  ${green('cv      ')} ${site}/cv/`);
  parts.push('', dim(`  Full site: ${site}  (Arabic: ${site}/ar/)`), '');
  return parts.join('\n');
}

export const GET: APIRoute = () => new Response(render(), { headers: { 'Content-Type': 'text/plain; charset=utf-8' } });
