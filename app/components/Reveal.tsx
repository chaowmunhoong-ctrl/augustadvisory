'use client';

import { useEffect, useRef } from 'react';

// Slides a block in when it scrolls into view (Jeffrey, 6 Dec 2026: "pictures appear from the side").
// Home page only; the old "no movement" rule (22 Nov) still holds on the other pages.
// Visitors with "reduce motion" switched on see everything still (globals.css).
export default function Reveal({ children, from = 'up', delay = 0, className = '' }: {
  children: React.ReactNode; from?: 'left' | 'right' | 'up' | 'wipe'; delay?: number; className?: string;
}) {
  // The outer frame is watched (always visible); the inner part moves or is wiped. A fully clipped
  // element is never seen by the browser, so watching it directly left wiped photos hidden (6 Dec bug).
  const ref = useRef<HTMLDivElement>(null);
  const inner = useRef<HTMLDivElement>(null);
  useEffect(() => {
    const el = ref.current, inn = inner.current;
    if (!el || !inn) return;
    inn.classList.add('rv-ready');
    const io = new IntersectionObserver(([e]) => {
      if (e.isIntersecting) { inn.classList.add('rv-in'); io.disconnect(); }
    }, { threshold: 0.15 });
    io.observe(el);
    // Already on screen when the page opens (e.g. the top photo): open it straight away,
    // without waiting for the observer, which some browsers delay until the first scroll.
    const t = window.setTimeout(() => {
      const r = el.getBoundingClientRect();
      if (r.top < window.innerHeight * 0.9 && r.bottom > 0) { inn.classList.add('rv-in'); io.disconnect(); }
    }, 60);
    return () => { io.disconnect(); window.clearTimeout(t); };
  }, []);
  return (
    <div ref={ref} className={className}>
      <div ref={inner} className={`rv rv-${from} h-full`} style={delay ? { transitionDelay: `${delay}ms` } : undefined}>
        {children}
      </div>
    </div>
  );
}
