// // import React, { useState, createContext, useMemo } from 'react';
// // import { ThemeProvider } from 'styled-components';
// // import { darkTheme, lightTheme } from '../styles/Themes';
// // import { GlobalStyles } from '../styles/GlobalStyles';

// // export const ThemeContext = createContext();

// // export const ThemeContextProvider = ({ children }) => {
// //   // Load theme from localStorage or default to 'light'
// //   const [themeMode, setThemeMode] = useState(() => {
// //     return localStorage.getItem('themeMode') || 'light';
// //   });

// //   const toggleTheme = () => {
// //     setThemeMode((prevMode) => {
// //       const newMode = prevMode === 'light' ? 'dark' : 'light';
// //       localStorage.setItem('themeMode', newMode);
// //       return newMode;
// //     });
// //   };

// //   const theme = themeMode === 'light' ? lightTheme : darkTheme;

// //   const contextValue = useMemo(() => ({
// //     themeMode,
// //     toggleTheme
// //   }), [themeMode]);

// //   return (
// //     <ThemeContext.Provider value={contextValue}>
// //       <ThemeProvider theme={theme}>
// //         <GlobalStyles />
// //         {children}
// //       </ThemeProvider>
// //     </ThemeContext.Provider>
// //   );
// // };


// // src/context/ThemeContext.jsx  (or wherever you keep it)
// import React, { useState, createContext, useMemo, useCallback } from 'react';
// import { ThemeProvider } from 'styled-components';
// import { darkTheme, lightTheme } from '../styles/Themes';
// import { GlobalStyles } from '../styles/GlobalStyles';

// export const ThemeContext = createContext();

// export const ThemeContextProvider = ({ children }) => {
//   const [themeMode, setThemeMode] = useState(() => {
//     return localStorage.getItem('themeMode') || 'dark'; // default dark to match sidebar
//   });

//   const toggleTheme = useCallback(() => {
//     setThemeMode(prev => {
//       const next = prev === 'light' ? 'dark' : 'light';
//       localStorage.setItem('themeMode', next);
//       return next;
//     });
//   }, []);

//   const theme = themeMode === 'light' ? lightTheme : darkTheme;

//   // Sync CSS vars to document root so sidebar & non-styled components pick them up
//   React.useEffect(() => {
//     const root = document.documentElement;
//     if (themeMode === 'dark') {
//       root.style.setProperty('--app-bg',       '#080f1e');
//       root.style.setProperty('--app-surface',  '#0f2040');
//       root.style.setProperty('--app-text',     '#c8d8f0');
//       root.style.setProperty('--app-primary',  '#00e5a0');
//       root.style.setProperty('--app-primary2', '#00c4ff');
//       root.style.setProperty('--app-border',   'rgba(255,255,255,0.07)');
//       root.setAttribute('data-theme', 'dark');
//     } else {
//       root.style.setProperty('--app-bg',       '#f0f4ff');
//       root.style.setProperty('--app-surface',  '#ffffff');
//       root.style.setProperty('--app-text',     '#0d1b3e');
//       root.style.setProperty('--app-primary',  '#00c48c');
//       root.style.setProperty('--app-primary2', '#0088ff');
//       root.style.setProperty('--app-border',   'rgba(0,0,0,0.08)');
//       root.setAttribute('data-theme', 'light');
//     }
//   }, [themeMode]);

//   const contextValue = useMemo(() => ({ themeMode, toggleTheme, theme }), [themeMode, toggleTheme, theme]);

//   return (
//     <ThemeContext.Provider value={contextValue}>
//       <ThemeProvider theme={theme}>
//         <GlobalStyles />
//         {children}
//       </ThemeProvider>
//     </ThemeContext.Provider>
//   );
// };






import React, { useState, createContext, useMemo, useCallback } from 'react';
import { ThemeProvider } from 'styled-components';
import { darkTheme, lightTheme } from '../styles/Themes';
import { GlobalStyles } from '../styles/GlobalStyles';

export const ThemeContext = createContext();

export const ThemeContextProvider = ({ children }) => {
  const [themeMode, setThemeMode] = useState(() => {
    return localStorage.getItem('themeMode') || 'dark';
  });

  const toggleTheme = useCallback(() => {
    setThemeMode(prev => {
      const next = prev === 'light' ? 'dark' : 'light';
      localStorage.setItem('themeMode', next);
      return next;
    });
  }, []);

  const theme = themeMode === 'light' ? lightTheme : darkTheme;

  React.useEffect(() => {
    const root = document.documentElement;

    if (themeMode === 'dark') {
      // ── App-wide vars ──
      root.style.setProperty('--app-bg',       '#080f1e');
      root.style.setProperty('--app-surface',  '#0f2040');
      root.style.setProperty('--app-text',     '#c8d8f0');
      root.style.setProperty('--app-primary',  '#00e5a0');
      root.style.setProperty('--app-primary2', '#00c4ff');
      root.style.setProperty('--app-border',   'rgba(255,255,255,0.07)');
      root.setAttribute('data-theme', 'dark');

      // ── Sidebar vars — dark ──
      root.style.setProperty('--sb-bg',        '#0a1628');
      root.style.setProperty('--sb-surface',   '#0f2040');
      root.style.setProperty('--sb-border',    'rgba(255,255,255,0.07)');
      root.style.setProperty('--sb-primary',   '#00e5a0');
      root.style.setProperty('--sb-primary2',  '#00c4ff');
      root.style.setProperty('--sb-accent',    '#ff6b6b');
      root.style.setProperty('--sb-text',      '#c8d8f0');
      root.style.setProperty('--sb-muted',     '#5e7a9e');
      root.style.setProperty('--sb-hover',     'rgba(0,229,160,0.06)');
      root.style.setProperty('--sb-active-bg', 'rgba(0,229,160,0.12)');

    } else {
      // ── App-wide vars ──
      root.style.setProperty('--app-bg',       '#f0f4ff');
      root.style.setProperty('--app-surface',  '#ffffff');
      root.style.setProperty('--app-text',     '#0d1b3e');
      root.style.setProperty('--app-primary',  '#00c48c');
      root.style.setProperty('--app-primary2', '#0088ff');
      root.style.setProperty('--app-border',   'rgba(0,0,0,0.08)');
      root.setAttribute('data-theme', 'light');

      // ── Sidebar vars — light ──
      root.style.setProperty('--sb-bg',        '#ffffff');
      root.style.setProperty('--sb-surface',   '#f0f4ff');
      root.style.setProperty('--sb-border',    'rgba(0,0,0,0.07)');
      root.style.setProperty('--sb-primary',   '#00c48c');
      root.style.setProperty('--sb-primary2',  '#0088ff');
      root.style.setProperty('--sb-accent',    '#ff5f7e');
      root.style.setProperty('--sb-text',      '#0d1b3e');
      root.style.setProperty('--sb-muted',     '#7a94bc');
      root.style.setProperty('--sb-hover',     'rgba(0,196,140,0.07)');
      root.style.setProperty('--sb-active-bg', 'rgba(0,196,140,0.10)');
    }
  }, [themeMode]);

  const contextValue = useMemo(
    () => ({ themeMode, toggleTheme, theme }),
    [themeMode, toggleTheme, theme]
  );

  return (
    <ThemeContext.Provider value={contextValue}>
      <ThemeProvider theme={theme}>
        <GlobalStyles />
        {children}
      </ThemeProvider>
    </ThemeContext.Provider>
  );
};