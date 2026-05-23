



import React from 'react';
import ReactDOM from 'react-dom/client';
import App from './App.jsx';
import { ThemeContextProvider } from './context/ThemeContext';
import { AuthProvider } from './pages/Auth/AuthContext.jsx';
import ErrorBoundary from './components/ErrorBoundary.jsx';
import { BrowserRouter } from "react-router-dom";

ReactDOM.createRoot(document.getElementById('root')).render(
  <React.StrictMode>

    {/* Router MUST be at the top */}
    <BrowserRouter>

      {/* ErrorBoundary must be INSIDE Router */}
      <ErrorBoundary>

        {/* AuthProvider MUST be wrapped by Router */}
        <AuthProvider>

          <ThemeContextProvider>
            <App />
          </ThemeContextProvider>

        </AuthProvider>

      </ErrorBoundary>

    </BrowserRouter>

  </React.StrictMode>
);
