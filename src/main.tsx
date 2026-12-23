import '@fontsource/antonio/400.css';
import '@sweepframe/css';
import './site.css';
import { StrictMode } from 'react';
import { createRoot, hydrateRoot } from 'react-dom/client';
import { App } from './App';
import { findRoute } from './routes';

const root = document.getElementById('root')!;
const app = (
  <StrictMode>
    <App route={findRoute(location.pathname)} />
  </StrictMode>
);

// Production HTML is prerendered; the dev server starts from an empty root.
if (root.firstElementChild) hydrateRoot(root, app);
else createRoot(root).render(app);
