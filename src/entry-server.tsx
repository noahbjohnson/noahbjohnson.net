import { StrictMode } from 'react';
import { renderToString } from 'react-dom/server';
import { App } from './App';
import { type Route, routes } from './routes';

export { routes };

export const render = (route: Route) =>
  renderToString(
    <StrictMode>
      <App route={route} />
    </StrictMode>,
  );
