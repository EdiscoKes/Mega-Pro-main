// // // import { createGlobalStyle } from 'styled-components';

// // // export const GlobalStyles = createGlobalStyle`
// // //   *, *::before, *::after {
// // //     box-sizing: border-box;
// // //   }

// // //   body {
// // //     background: ${({ theme }) => theme.body};
// // //     color: ${({ theme }) => theme.text};
// // //     margin: 0;
// // //     padding: 0;
// // //     font-family: 'Segoe UI', Tahoma, Geneva, Verdana, sans-serif;
// // //     transition: all 0.50s linear;
// // //     min-height: 100vh;
// // //   }

// // //   h1, h2, h3, h4, h5, h6 {
// // //     color: ${({ theme }) => theme.primary};
// // //   }

// // //   // General Link Styling
// // //   a {
// // //     color: ${({ theme }) => theme.primary};
// // //     text-decoration: none;
// // //     &:hover {
// // //       text-decoration: underline;
// // //     }
// // //   }

// // //   // Button base style
// // //   button {
// // //     background: ${({ theme }) => theme.primary};
// // //     color: white;
// // //     border: none;
// // //     padding: 10px 15px;
// // //     border-radius: 5px;
// // //     cursor: pointer;
// // //     transition: background 0.3s;
// // //     &:hover {
// // //       background: #0056b3; // Darker blue on hover
// // //     }
// // //   }
// // // `;




// // // src/styles/GlobalStyles.js
// // import { createGlobalStyle } from 'styled-components';

// // export const GlobalStyles = createGlobalStyle`
// //   @import url('https://fonts.googleapis.com/css2?family=Sora:wght@300;400;500;600;700&family=JetBrains+Mono:wght@400;500;600&display=swap');

// //   *, *::before, *::after {
// //     box-sizing: border-box;
// //     margin: 0;
// //     padding: 0;
// //   }

// //   :root {
// //     /* Sidebar CSS vars — always dark, synced with sidebar component */
// //     --sb-bg:        #0a1628;
// //     --sb-surface:   #0f2040;
// //     --sb-border:    rgba(255,255,255,0.07);
// //     --sb-primary:   #00e5a0;
// //     --sb-primary2:  #00c4ff;
// //     --sb-accent:    #ff6b6b;
// //     --sb-text:      #c8d8f0;
// //     --sb-muted:     #5e7a9e;
// //     --sb-hover:     rgba(0,229,160,0.06);
// //     --sb-active-bg: rgba(0,229,160,0.12);
// //     --sb-width:     270px;
// //     --sb-collapsed: 72px;
// //     --sb-radius:    14px;
// //     --sb-duration:  0.32s;
// //     --sb-ease:      cubic-bezier(.4,0,.2,1);
// //   }

// //   html {
// //     font-size: 16px;
// //     -webkit-text-size-adjust: 100%;
// //     scroll-behavior: smooth;
// //   }

// //   body {
// //     font-family: 'Sora', sans-serif;
// //     background: ${({ theme }) => theme.background};
// //     color: ${({ theme }) => theme.text};
// //     min-height: 100vh;
// //     line-height: 1.6;
// //     transition:
// //       background 0.35s cubic-bezier(.4,0,.2,1),
// //       color 0.35s cubic-bezier(.4,0,.2,1);
// //     -webkit-font-smoothing: antialiased;
// //     -moz-osx-font-smoothing: grayscale;
// //     overflow-x: hidden;
// //   }

// //   /* ── Layout shell ── */
// //   #root {
// //     display: flex;
// //     min-height: 100vh;
// //   }

// //   main, .main-content, #main-content {
// //     flex: 1;
// //     min-height: 100vh;
// //     background: ${({ theme }) => theme.background};
// //     transition:
// //       background 0.35s cubic-bezier(.4,0,.2,1),
// //       margin-left var(--sb-duration) var(--sb-ease);
// //   }

// //   /* ── Scrollbars ── */
// //   ::-webkit-scrollbar            { width: 5px; height: 5px; }
// //   ::-webkit-scrollbar-track      { background: transparent; }
// //   ::-webkit-scrollbar-thumb      {
// //     background: ${({ theme }) => theme.mode === 'dark'
// //       ? 'rgba(255,255,255,0.1)'
// //       : 'rgba(0,0,0,0.12)'};
// //     border-radius: 999px;
// //   }
// //   ::-webkit-scrollbar-thumb:hover {
// //     background: ${({ theme }) => theme.primary};
// //   }

// //   /* ── Sidebar scrollbar ── */
// //   .sb-scroll::-webkit-scrollbar       { width: 3px; }
// //   .sb-scroll::-webkit-scrollbar-track { background: transparent; }
// //   .sb-scroll::-webkit-scrollbar-thumb { background: var(--sb-border); border-radius: 999px; }

// //   /* ── Typography ── */
// //   h1, h2, h3, h4, h5, h6 {
// //     font-family: 'Sora', sans-serif;
// //     font-weight: 700;
// //     color: ${({ theme }) => theme.text};
// //     line-height: 1.3;
// //     transition: color 0.3s;
// //   }

// //   p { color: ${({ theme }) => theme.textSecondary}; transition: color 0.3s; }

// //   a {
// //     color: ${({ theme }) => theme.primary};
// //     text-decoration: none;
// //     transition: color 0.2s;
// //     &:hover { color: ${({ theme }) => theme.primary2}; }
// //   }

// //   button { font-family: 'Sora', sans-serif; }
// //   input, textarea, select { font-family: 'Sora', sans-serif; }

// //   code, pre, .mono {
// //     font-family: 'JetBrains Mono', monospace;
// //   }

// //   /* ── Cards ── */
// //   .card {
// //     background: ${({ theme }) => theme.surface};
// //     border: 1px solid ${({ theme }) => theme.border};
// //     border-radius: 16px;
// //     box-shadow: ${({ theme }) => theme.shadowCard};
// //     transition: background 0.35s, border-color 0.35s, box-shadow 0.35s;
// //   }

// //   /* ── Animations ── */
// //   @keyframes sb-slide-in {
// //     from { opacity: 0; transform: translateX(-18px); }
// //     to   { opacity: 1; transform: translateX(0); }
// //   }
// //   @keyframes sb-fade-in {
// //     from { opacity: 0; transform: translateY(6px); }
// //     to   { opacity: 1; transform: translateY(0); }
// //   }
// //   @keyframes sb-pulse-dot {
// //     0%, 100% { box-shadow: 0 0 0 0 rgba(0,229,160,0.4); }
// //     50%       { box-shadow: 0 0 0 6px rgba(0,229,160,0); }
// //   }
// //   @keyframes sb-shimmer {
// //     0%   { background-position: -200% center; }
// //     100% { background-position:  200% center; }
// //   }
// //   @keyframes sb-rotate {
// //     from { transform: rotate(0deg); }
// //     to   { transform: rotate(360deg); }
// //   }
// //   @keyframes fadeSlideUp {
// //     from { opacity: 0; transform: translateY(12px); }
// //     to   { opacity: 1; transform: translateY(0); }
// //   }
// //   @keyframes ripple {
// //     from { transform: scale(0); opacity: 0.6; }
// //     to   { transform: scale(2.5); opacity: 0; }
// //   }
// //   @keyframes glow-pulse {
// //     0%, 100% { box-shadow: 0 0 0 0 rgba(0,229,160,0.3); }
// //     50%       { box-shadow: 0 0 20px 4px rgba(0,229,160,0.15); }
// //   }

// //   /* ── Utility ── */
// //   .visually-hidden {
// //     position: absolute;
// //     width: 1px; height: 1px;
// //     overflow: hidden;
// //     clip: rect(0,0,0,0);
// //     white-space: nowrap;
// //   }

// //   /* ── Mobile tap highlight ── */
// //   * { -webkit-tap-highlight-color: transparent; }
// // `;




// import { createGlobalStyle } from 'styled-components';

// export const GlobalStyles = createGlobalStyle`
//   @import url('https://fonts.googleapis.com/css2?family=Sora:wght@300;400;500;600;700&family=JetBrains+Mono:wght@400;500;600&display=swap');

//   *, *::before, *::after {
//     box-sizing: border-box;
//     margin: 0;
//     padding: 0;
//   }

//   :root {
//     /* Layout geometry — never change with theme */
//     --sb-width:     270px;
//     --sb-collapsed: 72px;
//     --sb-radius:    14px;
//     --sb-duration:  0.32s;
//     --sb-ease:      cubic-bezier(.4,0,.2,1);

//     /* Colour vars are set by ThemeContext on the documentElement,
//        these are just safe fallbacks so nothing flashes on first paint */
//     --sb-bg:        #0a1628;
//     --sb-surface:   #0f2040;
//     --sb-border:    rgba(255,255,255,0.07);
//     --sb-primary:   #00e5a0;
//     --sb-primary2:  #00c4ff;
//     --sb-accent:    #ff6b6b;
//     --sb-text:      #c8d8f0;
//     --sb-muted:     #5e7a9e;
//     --sb-hover:     rgba(0,229,160,0.06);
//     --sb-active-bg: rgba(0,229,160,0.12);
//   }

//   html {
//     font-size: 16px;
//     -webkit-text-size-adjust: 100%;
//     scroll-behavior: smooth;
//   }

//   body {
//     font-family: 'Sora', sans-serif;
//     background: ${({ theme }) => theme.background};
//     color: ${({ theme }) => theme.text};
//     min-height: 100vh;
//     line-height: 1.6;
//     transition:
//       background 0.35s cubic-bezier(.4,0,.2,1),
//       color 0.35s cubic-bezier(.4,0,.2,1);
//     -webkit-font-smoothing: antialiased;
//     -moz-osx-font-smoothing: grayscale;
//     overflow-x: hidden;
//   }

//   #root {
//     display: flex;
//     min-height: 100vh;
//   }

//   main, .main-content, #main-content {
//     flex: 1;
//     min-height: 100vh;
//     background: ${({ theme }) => theme.background};
//     transition:
//       background 0.35s cubic-bezier(.4,0,.2,1),
//       margin-left var(--sb-duration) var(--sb-ease);
//   }

//   /* ── Scrollbars ── */
//   ::-webkit-scrollbar            { width: 5px; height: 5px; }
//   ::-webkit-scrollbar-track      { background: transparent; }
//   ::-webkit-scrollbar-thumb      {
//     background: ${({ theme }) => theme.mode === 'dark'
//       ? 'rgba(255,255,255,0.1)'
//       : 'rgba(0,0,0,0.12)'};
//     border-radius: 999px;
//   }
//   ::-webkit-scrollbar-thumb:hover { background: ${({ theme }) => theme.primary}; }

//   .sb-scroll::-webkit-scrollbar       { width: 3px; }
//   .sb-scroll::-webkit-scrollbar-track { background: transparent; }
//   .sb-scroll::-webkit-scrollbar-thumb { background: var(--sb-border); border-radius: 999px; }

//   /* ── Typography ── */
//   h1, h2, h3, h4, h5, h6 {
//     font-family: 'Sora', sans-serif;
//     font-weight: 700;
//     color: ${({ theme }) => theme.text};
//     line-height: 1.3;
//     transition: color 0.3s;
//   }

//   p { color: ${({ theme }) => theme.textSecondary}; transition: color 0.3s; }

//   a {
//     color: ${({ theme }) => theme.primary};
//     text-decoration: none;
//     transition: color 0.2s;
//     &:hover { color: ${({ theme }) => theme.primary2}; }
//   }

//   button { font-family: 'Sora', sans-serif; }
//   input, textarea, select { font-family: 'Sora', sans-serif; }
//   code, pre, .mono { font-family: 'JetBrains Mono', monospace; }

//   .card {
//     background: ${({ theme }) => theme.surface};
//     border: 1px solid ${({ theme }) => theme.border};
//     border-radius: 16px;
//     box-shadow: ${({ theme }) => theme.shadowCard};
//     transition: background 0.35s, border-color 0.35s, box-shadow 0.35s;
//   }

//   /* ── Animations ── */
//   @keyframes sb-slide-in {
//     from { opacity: 0; transform: translateX(-18px); }
//     to   { opacity: 1; transform: translateX(0); }
//   }
//   @keyframes sb-fade-in {
//     from { opacity: 0; transform: translateY(6px); }
//     to   { opacity: 1; transform: translateY(0); }
//   }
//   @keyframes sb-pulse-dot {
//     0%, 100% { box-shadow: 0 0 0 0 rgba(0,229,160,0.4); }
//     50%       { box-shadow: 0 0 0 6px rgba(0,229,160,0); }
//   }
//   @keyframes sb-shimmer {
//     0%   { background-position: -200% center; }
//     100% { background-position:  200% center; }
//   }
//   @keyframes sb-rotate {
//     from { transform: rotate(0deg); }
//     to   { transform: rotate(360deg); }
//   }
//   @keyframes fadeSlideUp {
//     from { opacity: 0; transform: translateY(12px); }
//     to   { opacity: 1; transform: translateY(0); }
//   }
//   @keyframes ripple {
//     from { transform: scale(0); opacity: 0.6; }
//     to   { transform: scale(2.5); opacity: 0; }
//   }
//   @keyframes glow-pulse {
//     0%, 100% { box-shadow: 0 0 0 0 rgba(0,229,160,0.3); }
//     50%       { box-shadow: 0 0 20px 4px rgba(0,229,160,0.15); }
//   }

//   .visually-hidden {
//     position: absolute;
//     width: 1px; height: 1px;
//     overflow: hidden;
//     clip: rect(0,0,0,0);
//     white-space: nowrap;
//   }

//   * { -webkit-tap-highlight-color: transparent; }
// `;





import { createGlobalStyle } from 'styled-components';

export const GlobalStyles = createGlobalStyle`
  @import url('https://fonts.googleapis.com/css2?family=Sora:wght@300;400;500;600;700&family=JetBrains+Mono:wght@400;500;600&display=swap');

  *, *::before, *::after {
    box-sizing: border-box;
    margin: 0;
    padding: 0;
  }

  :root {
    /* Layout geometry — never change with theme */
    --sb-width:     270px;
    --sb-collapsed: 72px;
    --sb-radius:    14px;
    --sb-duration:  0.32s;
    --sb-ease:      cubic-bezier(.4,0,.2,1);

    /* Colour vars are set by ThemeContext on the documentElement,
       these are just safe fallbacks so nothing flashes on first paint */
    --sb-bg:        #0a1628;
    --sb-surface:   #0f2040;
    --sb-border:    rgba(255,255,255,0.07);
    --sb-primary:   #00e5a0;
    --sb-primary2:  #00c4ff;
    --sb-accent:    #ff6b6b;
    --sb-text:      #c8d8f0;
    --sb-muted:     #5e7a9e;
    --sb-hover:     rgba(0,229,160,0.06);
    --sb-active-bg: rgba(0,229,160,0.12);
  }

  html {
    font-size: 16px;
    -webkit-text-size-adjust: 100%;
    scroll-behavior: smooth;
  }

  body {
    font-family: 'Sora', sans-serif;
    background: ${({ theme }) => theme.background};
    color: ${({ theme }) => theme.text};
    min-height: 100vh;
    line-height: 1.6;
    transition:
      background 0.35s cubic-bezier(.4,0,.2,1),
      color 0.35s cubic-bezier(.4,0,.2,1);
    -webkit-font-smoothing: antialiased;
    -moz-osx-font-smoothing: grayscale;
    overflow-x: hidden;
  }

  #root {
    display: flex;
    min-height: 100vh;
  }

  main, .main-content, #main-content {
    flex: 1;
    min-height: 100vh;
    background: ${({ theme }) => theme.background};
    transition:
      background 0.35s cubic-bezier(.4,0,.2,1),
      margin-left var(--sb-duration) var(--sb-ease);
  }

  /* ── Scrollbars ── */
  ::-webkit-scrollbar            { width: 5px; height: 5px; }
  ::-webkit-scrollbar-track      { background: transparent; }
  ::-webkit-scrollbar-thumb      {
    background: ${({ theme }) => theme.mode === 'dark'
      ? 'rgba(255,255,255,0.1)'
      : 'rgba(0,0,0,0.12)'};
    border-radius: 999px;
  }
  ::-webkit-scrollbar-thumb:hover { background: ${({ theme }) => theme.primary}; }

  .sb-scroll::-webkit-scrollbar       { width: 3px; }
  .sb-scroll::-webkit-scrollbar-track { background: transparent; }
  .sb-scroll::-webkit-scrollbar-thumb { background: var(--sb-border); border-radius: 999px; }

  /* ── Typography ── */
  h1, h2, h3, h4, h5, h6 {
    font-family: 'Sora', sans-serif;
    font-weight: 700;
    color: ${({ theme }) => theme.text};
    line-height: 1.3;
    transition: color 0.3s;
  }

  p { color: ${({ theme }) => theme.textSecondary}; transition: color 0.3s; }

  a {
    color: ${({ theme }) => theme.primary};
    text-decoration: none;
    transition: color 0.2s;
    &:hover { color: ${({ theme }) => theme.primary2}; }
  }

  button { font-family: 'Sora', sans-serif; }
  input, textarea, select { font-family: 'Sora', sans-serif; }
  code, pre, .mono { font-family: 'JetBrains Mono', monospace; }

  .card {
    background: ${({ theme }) => theme.surface};
    border: 1px solid ${({ theme }) => theme.border};
    border-radius: 16px;
    box-shadow: ${({ theme }) => theme.shadowCard};
    transition: background 0.35s, border-color 0.35s, box-shadow 0.35s;
  }

  /* ── Animations ── */
  @keyframes sb-slide-in {
    from { opacity: 0; transform: translateX(-18px); }
    to   { opacity: 1; transform: translateX(0); }
  }
  @keyframes sb-fade-in {
    from { opacity: 0; transform: translateY(6px); }
    to   { opacity: 1; transform: translateY(0); }
  }
  @keyframes sb-pulse-dot {
    0%, 100% { box-shadow: 0 0 0 0 rgba(0,229,160,0.4); }
    50%       { box-shadow: 0 0 0 6px rgba(0,229,160,0); }
  }
  @keyframes sb-shimmer {
    0%   { background-position: -200% center; }
    100% { background-position:  200% center; }
  }
  @keyframes sb-rotate {
    from { transform: rotate(0deg); }
    to   { transform: rotate(360deg); }
  }
  @keyframes fadeSlideUp {
    from { opacity: 0; transform: translateY(12px); }
    to   { opacity: 1; transform: translateY(0); }
  }
  @keyframes ripple {
    from { transform: scale(0); opacity: 0.6; }
    to   { transform: scale(2.5); opacity: 0; }
  }
  @keyframes glow-pulse {
    0%, 100% { box-shadow: 0 0 0 0 rgba(0,229,160,0.3); }
    50%       { box-shadow: 0 0 20px 4px rgba(0,229,160,0.15); }
  }

  .visually-hidden {
    position: absolute;
    width: 1px; height: 1px;
    overflow: hidden;
    clip: rect(0,0,0,0);
    white-space: nowrap;
  }

  * { -webkit-tap-highlight-color: transparent; }








  * {
  box-sizing: border-box;
}

html,
body,
#root {
  width: 100%;
  min-height: 100%;
  overflow-x: hidden;
}

body {
  margin: 0;
}
`;





