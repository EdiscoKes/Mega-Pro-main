// export const lightTheme = {
//   body: '#F0F2F5', // Light background
//   text: '#333333', // Dark text
//   cardBackground: '#FFFFFF',
//   sidebarBackground: '#FFFFFF',
//   primary: '#007BFF', // Blue accent
//   secondary: '#6C757D', // Grey
//   borderColor: '#E0E0E0',
//   boxShadow: '0 4px 6px rgba(0, 0, 0, 0.1)',
// };

// export const darkTheme = {
//   body: '#121212', // Dark background
//   text: '#F0F0F0', // Light text
//   cardBackground: '#1E1E1E',
//   sidebarBackground: '#1E1E1E',
//   primary: '#00BFFF', // Sky blue accent for dark theme
//   secondary: '#A0A0A0',
//   borderColor: '#333333',
//   boxShadow: '0 4px 6px rgba(0, 0, 0, 0.5)',
// };


// src/styles/Themes.js

export const lightTheme = {
  mode: 'light',

  // Backgrounds
  background:        '#f0f4ff',
  backgroundAlt:     '#ffffff',
  backgroundDeep:    '#e4ecff',
  surface:           '#ffffff',
  surfaceAlt:        '#f7f9ff',

  // Sidebar (always dark navy — matches sidebar design)
  sidebarBackground: '#0a1628',
  sidebarSurface:    '#0f2040',

  // Topbar
  topbarBg:          'rgba(255,255,255,0.85)',
  topbarBorder:      'rgba(99,130,255,0.15)',

  // Primary accents
  primary:           '#00c48c',
  primary2:          '#0088ff',
  primaryText:       '#ffffff',
  accent:            '#ff5f7e',
  accentBlue:        '#2563eb',

  // Text
  text:              '#0d1b3e',
  textSecondary:     '#3d5a8a',
  muted:             '#7a94bc',

  // UI chrome
  border:            'rgba(0,0,0,0.08)',
  borderStrong:      'rgba(0,0,0,0.15)',
  hoverBg:           'rgba(0,136,255,0.07)',
  activeBg:          'rgba(0,196,140,0.12)',

  // Shadows
  shadow:            '0 4px 24px rgba(37,99,235,0.10)',
  shadowStrong:      '0 8px 40px rgba(37,99,235,0.18)',
  shadowCard:        '0 2px 12px rgba(0,0,0,0.08)',

  // Notification colours
  notifUnread:       'rgba(239,68,68,0.12)',
  notifViewed:       'rgba(234,179,8,0.12)',

  // Toggle
  toggleBg:          '#e2e8f7',
  toggleKnob:        '#ffffff',
};

export const darkTheme = {
  mode: 'dark',

  // Backgrounds
  background:        '#080f1e',
  backgroundAlt:     '#0a1628',
  backgroundDeep:    '#060c18',
  surface:           '#0f2040',
  surfaceAlt:        '#0d1a35',

  // Sidebar
  sidebarBackground: '#0a1628',
  sidebarSurface:    '#0f2040',

  // Topbar
  topbarBg:          'rgba(10,22,40,0.92)',
  topbarBorder:      'rgba(255,255,255,0.06)',

  // Primary accents
  primary:           '#00e5a0',
  primary2:          '#00c4ff',
  primaryText:       '#0a1628',
  accent:            '#ff6b6b',
  accentBlue:        '#3b82f6',

  // Text
  text:              '#c8d8f0',
  textSecondary:     '#7a99c2',
  muted:             '#5e7a9e',

  // UI chrome
  border:            'rgba(255,255,255,0.07)',
  borderStrong:      'rgba(255,255,255,0.12)',
  hoverBg:           'rgba(0,229,160,0.06)',
  activeBg:          'rgba(0,229,160,0.12)',

  // Shadows
  shadow:            '0 4px 24px rgba(0,0,0,0.35)',
  shadowStrong:      '0 8px 40px rgba(0,0,0,0.55)',
  shadowCard:        '0 2px 12px rgba(0,0,0,0.3)',

  // Notification colours
  notifUnread:       'rgba(239,68,68,0.20)',
  notifViewed:       'rgba(234,179,8,0.20)',

  // Toggle
  toggleBg:          '#1a3050',
  toggleKnob:        '#00e5a0',
};