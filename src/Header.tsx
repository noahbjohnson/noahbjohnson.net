import type { MouseEvent } from 'react';
import { Frame } from './Frame';
import { type Route, routes } from './routes';

function Intro() {
  return (
    <div className="intro">
      <div>
        <p className="opening">
          Player-coach for <span className="unbroken">high-volume</span> systems and{' '}
          <span className="unbroken">high-velocity</span> teams.
        </p>
        <p>
          I build systems that have to hold up under real traffic, and I lead the team that keeps them running. I'm calm
          in an incident, opinionated about architecture, and comfortable juggling ten things without dropping one. I'm
          as at home in a large multi-tenant cloud deployment as I am in an offline-first PWA.
        </p>
      </div>
      <div className="record">
        <img src="/avatar.webp" alt="Illustrated portrait of Noah B. Johnson" width="104" height="104" />
        <dl className="sf-fields">
          <dt>Job</dt>
          <dd>Engineering lead, FORM</dd>
          <dt>Home</dt>
          <dd>Madison, Wisconsin</dd>
        </dl>
      </div>
    </div>
  );
}

interface HeaderProps {
  current: Route;
  /** Whether the intro is showing. The bar and the page links always are. */
  open: boolean;
  onToggle: () => void;
  onNavigate: (event: MouseEvent, route: Route) => void;
}

/** The top section every page shares. */
export function Header({ current, open, onToggle, onNavigate }: HeaderProps) {
  const sidebar = (
    <div className="sf-frame__sidebar">
      <nav aria-label="Site">
        {routes.map((route) => (
          <a
            key={route.path}
            className={`sf-block ${route.role}`}
            href={route.path}
            aria-current={route === current ? 'page' : undefined}
            onClick={(event) => onNavigate(event, route)}
          >
            {route.label}
          </a>
        ))}
      </nav>
      <button
        className="sf-block sf-frame__toggle"
        type="button"
        aria-expanded={open}
        aria-controls="intro"
        onClick={onToggle}
      >
        Intro
      </button>
    </div>
  );
  return (
    <Frame className={open ? 'upper' : 'upper sf-frame--collapsed'} heading="Noah B. Johnson" sidebar={sidebar}>
      <div id="intro">
        <Intro />
      </div>
    </Frame>
  );
}
