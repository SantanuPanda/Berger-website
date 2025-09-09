import { useCallback } from 'react';

export const useSmoothScroll = () => {
  const scrollTo = useCallback((targetId) => {
    const targetElement = document.getElementById(targetId);
    if (!targetElement) return;

    const lenis = window.lenis; // Access the global Lenis instance
    if (lenis) {
      lenis.scrollTo(targetElement, {
        offset: 0,
        immediate: false,
        duration: 1.2,
        easing: (t) => Math.min(1, 1.001 - Math.pow(2, -10 * t)),
      });
    }
  }, []);

  return { scrollTo };
};
