import { type RefObject, useEffect } from 'react';

const scrollKeys = new Set([' ', 'ArrowDown', 'ArrowUp', 'PageDown', 'PageUp', 'Home', 'End']);

/**
 * With the page itself fixed, scroll keys do nothing until something in the scrolling
 * region has focus. This hands them to the region while nothing else has it.
 */
export function useScrollKeys(region: RefObject<HTMLElement | null>) {
  useEffect(() => {
    const onKeyDown = (event: KeyboardEvent) => {
      const { current } = region;
      if (!current || !scrollKeys.has(event.key) || document.activeElement !== document.body) return;
      if (current.scrollHeight > current.clientHeight) current.focus({ preventScroll: true });
    };
    document.addEventListener('keydown', onKeyDown);
    return () => document.removeEventListener('keydown', onKeyDown);
  }, [region]);
}
