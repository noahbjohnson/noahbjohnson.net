import type { ReactNode } from 'react';
import { type Route, routes } from './routes';

/*
 * The frames are Sweepframe's CSS classes on plain HTML, so the prerendered page is drawn
 * in full before any script runs.
 */

export function SiteNav({ current }: { current: Route['path'] }) {
  return (
    <nav className="sf-frame__sidebar" aria-label="Site">
      {routes.map(({ path, label, role }) => (
        <a
          key={path}
          className={`sf-block ${role}`}
          href={path}
          aria-current={path === current ? 'page' : undefined}
        >
          {label}
        </a>
      ))}
      <span className="sf-block sf-frame__spacer sf-role-muted" aria-hidden="true" />
    </nav>
  );
}

function Bar({ position, heading }: { position: 'header' | 'footer'; heading?: string }) {
  return (
    <div className={`sf-frame__${position} sf-bar`}>
      <span className="sf-bar__segment" />
      {heading && <h1 className="sf-bar__title">{heading}</h1>}
      <span className="sf-bar__cap" />
    </div>
  );
}

/** One framed region: a side arm, header and footer bars, and the content between them. */
export function Frame({
  heading,
  sidebar,
  className,
  children,
}: {
  heading?: string;
  /** The side arm. Without one it is a plain block of color. */
  sidebar?: ReactNode;
  className?: string;
  children: ReactNode;
}) {
  return (
    <div className={['sf-frame', className].filter(Boolean).join(' ')}>
      <div className="sf-frame__layout">
        <div className="sf-frame__elbow sf-frame__elbow--top" />
        <Bar position="header" heading={heading} />
        {sidebar ?? (
          <div className="sf-frame__sidebar" aria-hidden="true">
            <span className="sf-block sf-frame__spacer sf-role-muted" />
          </div>
        )}
        <div className="sf-frame__content">{children}</div>
        <div className="sf-frame__elbow sf-frame__elbow--bottom" />
        <Bar position="footer" />
      </div>
    </div>
  );
}

export function ExternalLink({
  href,
  className,
  children,
}: {
  href: string;
  className?: string;
  children: ReactNode;
}) {
  return (
    <a className={className} href={href} target="_blank" rel="noopener">
      {children}
    </a>
  );
}
