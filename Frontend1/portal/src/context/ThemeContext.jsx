import React, { useState, createContext, useMemo } from 'react';
import { ThemeProvider } from 'styled-components';
import { darkTheme, lightTheme } from '../styles/Themes';
import { GlobalStyles } from '../styles/GlobalStyles';

export const ThemeContext = createContext();

export const ThemeContextProvider = ({ children }) => {
  // Load theme from localStorage or default to 'light'
  const [themeMode, setThemeMode] = useState(() => {
    return localStorage.getItem('themeMode') || 'light';
  });

  const toggleTheme = () => {
    setThemeMode((prevMode) => {
      const newMode = prevMode === 'light' ? 'dark' : 'light';
      localStorage.setItem('themeMode', newMode);
      return newMode;
    });
  };

  const theme = themeMode === 'light' ? lightTheme : darkTheme;

  const contextValue = useMemo(() => ({
    themeMode,
    toggleTheme
  }), [themeMode]);

  return (
    <ThemeContext.Provider value={contextValue}>
      <ThemeProvider theme={theme}>
        <GlobalStyles />
        {children}
      </ThemeProvider>
    </ThemeContext.Provider>
  );
};