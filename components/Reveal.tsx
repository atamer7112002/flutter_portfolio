'use client';

import { useEffect, useRef } from 'react';

const revealTargets = [
  '.ref-heading',
  '.service-card',
  '.project-card',
  '.journey-card',
  '.process-grid article',
  '.credential-panel',
  '.toolkit-group',
  '.contact-ref > div',
].join(', ');

export function Reveal({ children }: { children: React.ReactNode }) {
  const ref = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const root = ref.current;
    if (!root || !('IntersectionObserver' in window)) return;

    // Items already on screen, including direct anchor visits, stay readable on load.
    const observer = new IntersectionObserver((entries) => {
      for (const { target, isIntersecting } of entries) {
        if (!isIntersecting) continue;
        target.classList.add('motion-enter');
        observer.unobserve(target);
      }
    }, { threshold: 0.12 });

    for (const target of root.querySelectorAll(revealTargets)) {
      if (target.getBoundingClientRect().top >= window.innerHeight) observer.observe(target);
    }

    return () => observer.disconnect();
  }, []);

  return <div ref={ref}>{children}</div>;
}
