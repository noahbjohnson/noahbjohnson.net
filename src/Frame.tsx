import { type ReactNode, type RefObject } from 'react';
import { useScrollKeys } from './useScrollKeys';

/*
 * The frames are Sweepframe's CSS classes on plain HTML, so the prerendered page is drawn
 * in full before any script runs.
 */

/** Makes the heading a button that opens and closes the frame. */
interface Toggle {
  open: boolean;
  /** The id of what it shows and hides. */
  controls: string;
  onToggle: () => void;
}

function Bar({
  position,
  heading,
  toggle,
}: {
  position: 'header' | 'footer';
  heading?: string;
  toggle?: Toggle;
}) {
  return (
    <div className={`sf-frame__${position} sf-bar`}>
      <span className="sf-bar__segment" />
      {heading && (
        <h1 className="sf-bar__title">
          {toggle ? (
            <button
              className="sf-bar__toggle"
              type="button"
              aria-expanded={toggle.open}
              aria-controls={toggle.controls}
              onClick={toggle.onToggle}
            >
              {heading}
            </button>
          ) : (
            heading
          )}
        </h1>
      )}
      <span className="sf-bar__cap" />
    </div>
  );
}

function Layout({ heading, toggle, sidebar, children }: FrameProps) {
  return (
    <div className="sf-frame__layout">
      <div className="sf-frame__elbow sf-frame__elbow--top" />
      <Bar position="header" heading={heading} toggle={toggle} />
      {sidebar ?? (
        <div className="sf-frame__sidebar" aria-hidden="true">
          <span className="sf-block sf-frame__spacer sf-role-muted" />
        </div>
      )}
      {children}
      <div className="sf-frame__elbow sf-frame__elbow--bottom" />
      <Bar position="footer" />
    </div>
  );
}

interface FrameProps {
  heading?: string;
  toggle?: Toggle;
  /** The side arm. Without one it is a plain block of color. */
  sidebar?: ReactNode;
  children: ReactNode;
}

/** One framed region: a side arm, header and footer bars, and the content between them. */
export function Frame({ className, children, ...layout }: FrameProps & { className?: string }) {
  return (
    <div className={['sf-frame', className].filter(Boolean).join(' ')}>
      <Layout {...layout}>
        <div className="sf-frame__content">{children}</div>
      </Layout>
    </div>
  );
}

/** A frame that takes the height left in the window and scrolls its content inside. */
export function ScrollFrame({
  label,
  content,
  children,
  ...layout
}: FrameProps & { label: string; content: RefObject<HTMLDivElement | null> }) {
  useScrollKeys(content);
  return (
    <div className="sf-frame scroll-frame">
      <Layout {...layout}>
        {/* Focusable, so it can be scrolled from the keyboard. */}
        <div className="sf-frame__content" ref={content} role="region" aria-label={label} tabIndex={0}>
          {children}
        </div>
      </Layout>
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
