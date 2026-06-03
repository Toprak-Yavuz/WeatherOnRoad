import { createContext, useContext, useState, useEffect } from 'react';
import { light, dark } from '../tokens.js';

const ThemeContext = createContext(null);

export function ThemeProvider({ children }) {
  const [theme, setTheme] = useState(() => localStorage.getItem('wor-theme') || 'light');

  useEffect(() => {
    localStorage.setItem('wor-theme', theme);
    document.body.style.background = theme === 'dark' ? dark.bg : light.bg;
  }, [theme]);

  const value = {
    theme,
    tok: theme === 'dark' ? dark : light,
    toggleTheme: () => setTheme(t => (t === 'light' ? 'dark' : 'light')),
  };

  return <ThemeContext.Provider value={value}>{children}</ThemeContext.Provider>;
}

export function useTheme() {
  const ctx = useContext(ThemeContext);
  if (!ctx) throw new Error('useTheme must be used within ThemeProvider');
  return ctx;
}
