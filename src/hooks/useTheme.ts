import { useState } from 'react';

export type Theme = 'light' | 'dark';

const storageKey = 'gk-digital-theme';

function applyTheme(theme: Theme) {
  document.documentElement.setAttribute('data-theme', theme);
  const meta = document.querySelector('meta[name="theme-color"]');
  if (meta) meta.setAttribute('content', theme === 'dark' ? '#17141C' : '#F8F6F2');
  localStorage.setItem(storageKey, theme);
}

export function useTheme() {
  const [theme, setTheme] = useState<Theme>(() => {
    return document.documentElement.getAttribute('data-theme') === 'dark' ? 'dark' : 'light';
  });

  function toggleTheme() {
    const next: Theme = theme === 'dark' ? 'light' : 'dark';
    applyTheme(next);
    setTheme(next);
  }

  return { theme, toggleTheme };
}
