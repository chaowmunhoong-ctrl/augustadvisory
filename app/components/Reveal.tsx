'use client';

import { useEffect, useRef } from 'react';

// Slides a block in when it scrolls into view (Jeffrey, 6 Dec 2026: "pictures appear from the side").
// Home page only; the old "no movement" rule (22 Nov) still holds on the other pages.
// Visitors with "reduce motion" switched on see everything still (globals.css).
export default function Reveal({ children, from = 'up', delay = 0, className = '' }: {
  children: React.ReactNode; from?: 'left' | 'right' | 'up' | 'wipe'; delay?: number; className?: string;
}) {
  const ref = useRef<HTMLDivElement>(null);
  useEffect(() => {
    const el = ref.current;
    if (!el) return;
    el.classList.add('rv-ready');
    const io = new IntersectionObserver(([e]) => {
      if (e.isIntersecting) { el.classList.add('rv-in'); io.disconnect(); }
    }, { threshold: 0.15 });
    io.observe(el);
    return () => io.disconnect();
  }, []);
  return (
    <div ref={ref} className={`rv rv-${from} ${className}`} style={delay ? { transitionDelay: `${delay}ms` } : undefined}>
      {children}
    </div>
  );
}
