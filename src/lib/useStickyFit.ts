import { useEffect, useRef } from 'react';

/**
 * Lets a sticky column taller than the window scroll to its end and then hold there, instead
 * of cutting off the bottom. Publishes the element's height for the CSS `top` calculation.
 */
export function useStickyFit<T extends HTMLElement>() {
  const ref = useRef<T>(null);

  useEffect(() => {
    const element = ref.current;
    if (!element) return;
    const observer = new ResizeObserver(() => {
      element.style.setProperty('--own-height', `${element.offsetHeight}px`);
    });
    observer.observe(element);
    return () => observer.disconnect();
  }, []);

  return ref;
}
