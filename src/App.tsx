import { type MouseEvent, useEffect, useRef, useState } from 'react';
import { ScrollFrame } from './Frame';
import { Header } from './Header';
import { findRoute, type Route } from './routes';

/**
 * The shared top section over the current page. Each page is its own prerendered address;
 * once loaded, the links swap only the bottom section, so the top keeps its state.
 */
export function App({ route: initial }: { route: Route }) {
  const [route, setRoute] = useState(initial);
  const [open, setOpen] = useState(true);
  const content = useRef<HTMLDivElement>(null);
  const shown = useRef(initial);

  useEffect(() => {
    const onPopState = () => setRoute(findRoute(location.pathname));
    addEventListener('popstate', onPopState);
    return () => removeEventListener('popstate', onPopState);
  }, []);

  useEffect(() => {
    if (shown.current === route) return;
    shown.current = route;
    document.title = route.title;
    const region = content.current;
    if (!region) return;
    region.scrollTop = 0;
    region.focus({ preventScroll: true });
    // Where the page scrolls as a whole, the new content can start out of view.
    const { top } = region.getBoundingClientRect();
    if (top < 0 || top > innerHeight / 2) region.scrollIntoView();
  }, [route]);

  const navigate = (event: MouseEvent, next: Route) => {
    // Leave new tabs, new windows and downloads to the browser.
    if (event.button !== 0 || event.metaKey || event.ctrlKey || event.shiftKey || event.altKey) return;
    event.preventDefault();
    if (next === route) return;
    history.pushState(null, '', next.path);
    setRoute(next);
  };

  const { Page } = route;
  return (
    <main className="sf-split window">
      <Header current={route} open={open} onToggle={() => setOpen(!open)} onNavigate={navigate} />
      <ScrollFrame label={route.label} content={content}>
        <Page key={route.path} />
      </ScrollFrame>
    </main>
  );
}
