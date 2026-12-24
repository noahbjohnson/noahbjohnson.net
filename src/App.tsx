import type { Route } from './routes';

export function App({ route }: { route: Route }) {
  const { Page } = route;
  return (
    <main>
      <Page />
    </main>
  );
}
