import React, { createContext, useContext, useState, useEffect, ReactNode } from 'react';
import { COLORS, DARK_COLORS } from '../constants/colors';
import { setItem, getItem, STORAGE_KEYS } from '../utils/storage.utils';

interface ThemeContextType {
  isDark: boolean;
  colors: typeof COLORS;
  toggleTheme: () => void;
  setTheme: (isDark: boolean) => void;
}

const ThemeContext = createContext<ThemeContextType | undefined>(undefined);

export const ThemeProvider = ({ children }: { children: ReactNode }) => {
  const [isDark, setIsDark] = useState(false);

  useEffect(() => {
    loadTheme();
  }, []);

  const loadTheme = async () => {
    const savedTheme = await getItem<boolean>(STORAGE_KEYS.THEME);
    if (savedTheme !== null) {
      setIsDark(savedTheme);
    }
  };

  const toggleTheme = async () => {
    const newTheme = !isDark;
    setIsDark(newTheme);
    await setItem(STORAGE_KEYS.THEME, newTheme);
  };

  const setTheme = async (dark: boolean) => {
    setIsDark(dark);
    await setItem(STORAGE_KEYS.THEME, dark);
  };

  const colors = isDark ? DARK_COLORS : COLORS;

  return (
    <ThemeContext.Provider value={{ isDark, colors, toggleTheme, setTheme }}>
      {children}
    </ThemeContext.Provider>
  );
};

export const useThemeContext = () => {
  const context = useContext(ThemeContext);
  if (!context) {
    throw new Error('useThemeContext must be used within ThemeProvider');
  }
  return context;
};
