import { useEffect } from 'react';

export function useSectionReveal(activePage) {
  useEffect(() => {
    const targets = [...document.querySelectorAll('main .band, .site-footer')];
    if (targets.length === 0) return undefined;

    const prefersReduced =
      typeof window.matchMedia === 'function' &&
      window.matchMedia('(prefers-reduced-motion: reduce)').matches;

    if (prefersReduced || typeof IntersectionObserver === 'undefined') {
      targets.forEach((el) => el.setAttribute('data-reveal', 'visible'));
      return undefined;
    }

    const revealVisibleInViewport = () => {
      const limit = window.innerHeight * 1.15;
      targets.forEach((el) => {
        if (el.getBoundingClientRect().top <= limit) {
          el.setAttribute('data-reveal', 'visible');
        }
      });
    };

    targets.forEach((el) => {
      if (el.getBoundingClientRect().top <= window.innerHeight * 1.05) {
        el.setAttribute('data-reveal', 'visible');
      } else {
        el.setAttribute('data-reveal', 'ready');
      }
    });

    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            entry.target.setAttribute('data-reveal', 'visible');
            observer.unobserve(entry.target);
          }
        });
      },
      { rootMargin: '0px 0px 80px 0px', threshold: 0.02 }
    );

    targets.forEach((el) => {
      if (el.getAttribute('data-reveal') !== 'visible') {
        observer.observe(el);
      }
    });

    window.addEventListener('scroll', revealVisibleInViewport, { passive: true });
    const safetyTimer = window.setTimeout(revealVisibleInViewport, 250);

    return () => {
      observer.disconnect();
      window.removeEventListener('scroll', revealVisibleInViewport);
      window.clearTimeout(safetyTimer);
    };
  }, [activePage]);
}
