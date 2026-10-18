export type Theme = 'dark' | 'light';

const THEME_KEY = 'apexhabit_theme_v1';

export function getInitialTheme(): Theme {
  try {
    const saved = localStorage.getItem(THEME_KEY);
    if (saved === 'dark' || saved === 'light') return saved;
    return 'dark'; // Dark theme default for superhuman focus aesthetic
  } catch {
    return 'dark';
  }
}

export function applyTheme(theme: Theme): void {
  try {
    localStorage.setItem(THEME_KEY, theme);
    if (theme === 'dark') {
      document.documentElement.classList.add('dark');
      document.documentElement.classList.remove('light');
    } else {
      document.documentElement.classList.remove('dark');
      document.documentElement.classList.add('light');
    }
  } catch (e) {
    console.error('Failed to apply theme', e);
  }
}
