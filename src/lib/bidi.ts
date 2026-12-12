import type { Lang } from '../content/site';

const escape = (s: string) =>
  s.replace(/&/g, '&amp;').replace(/</g, '&lt;').replace(/>/g, '&gt;').replace(/"/g, '&quot;');

// A run of Latin "words" (C#, .NET, ASP.NET Core, Restaurant365, Foothill / Restaurant365 ...).
// Trailing sentence punctuation is left outside so it lands on the correct side in RTL text.
const word = String.raw`\.?[A-Za-z0-9][A-Za-z0-9#+.\-]*[A-Za-z0-9#+]|\.?[A-Za-z0-9]`;
const run = new RegExp(String.raw`(?:${word})(?:(?:\s+|\s*/\s*)(?:${word}))*`, 'g');

/**
 * Returns HTML for a localized string. In Arabic, embedded Latin runs are isolated
 * as left-to-right so tokens like "C#" or ".NET" do not get scrambled by the bidi algorithm.
 */
export function rich(value: string, lang: Lang): string {
  if (lang !== 'ar') return escape(value);
  return escape(value.replace(/‎/g, '')).replace(run, (m) => `<bdi dir="ltr">${m}</bdi>`);
}
