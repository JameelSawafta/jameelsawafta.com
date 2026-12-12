/**
 * Colour themes, switched from the site terminal with `theme <name>`. The palettes live in
 * src/styles/global.css as :root[data-theme='<name>'] blocks; `bg` here feeds <meta name="theme-color">.
 */
export const themes = {
  default: { bg: '#0b0d10' },
  gruvbox: { bg: '#282828' },
  nord: { bg: '#2e3440' },
  catppuccin: { bg: '#1e1e2e' },
  'tokyo-night': { bg: '#1a1b26' },
} as const;

export type ThemeName = keyof typeof themes;
export const THEME_KEY = 'theme';
