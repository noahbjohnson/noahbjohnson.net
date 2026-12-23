import { SfFrame } from '@sweepframe/react';
import { type Route, routes } from './routes';

export function App({ route }: { route: Route }) {
  const { Page } = route;
  return (
    <SfFrame className="site-frame" landmarks fill navLabel="Site">
      <h1 slot="title">{route.heading}</h1>
      {routes.map(({ path, label, role }) => (
        <a
          key={path}
          slot="nav"
          className={`sf-block ${role}`}
          href={path}
          aria-current={path === route.path ? 'page' : undefined}
        >
          {label}
        </a>
      ))}
      <span slot="nav" className="sf-block sf-frame__spacer sf-role-muted" aria-hidden="true" />
      <div className="content">
        <Page />
      </div>
    </SfFrame>
  );
}
