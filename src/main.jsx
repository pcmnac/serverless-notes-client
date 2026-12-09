import { StrictMode } from 'react';
import { createRoot } from 'react-dom/client';
import { BrowserRouter } from 'react-router-dom';
import '@fontsource/open-sans/300.css';
import '@fontsource/open-sans/400.css';
import '@fontsource/open-sans/600.css';
import '@fontsource/open-sans/700.css';
import '@fontsource/pt-serif/400.css';
import 'bootstrap/dist/css/bootstrap.min.css';
import './index.css';
import App from './App.jsx';
import { configureAmplify } from './amplify.js';
import { getConfig } from './config.js';
import { initSentry } from './libs/errorLib.js';

const root = createRoot(document.getElementById('root'));

try {
  const config = getConfig();
  initSentry({ dsn: config.sentryDsn });
  configureAmplify(config);
  root.render(
    <StrictMode>
      <BrowserRouter>
        <App />
      </BrowserRouter>
    </StrictMode>,
  );
} catch (error) {
  // A bad build (missing VITE_* variables) should say so instead of showing a blank page.
  console.error(error);
  root.render(
    <div className="container pt-5 text-center">
      <h3>This app is not configured</h3>
      <p>{error.message}</p>
    </div>,
  );
}
