'use client';

import { useEffect, useRef } from 'react';

// Photo drifts a little slower than the page while scrolling, so it feels deep, not flat
// (Jeffrey, 6 Dec 2026: "why are all your images so still"). Home page only.
// The photo is scaled up a bit so its edges never show. "Reduce motion" = still photo.
export default function Parallax({ children, strength = 0.12, className = '' }: {
  children: React.ReactNode; strength?: number; className?: string;
}) {
  const outer = useRef<HTMLDivElement>(null);
  const inner = useRef<HTMLDivElement>(null);
  useEffect(() => {
    const o = outer.current, i = inner.current;
    if (!o || !i || window.matchMedia('(prefers-reduced-motion: reduce)').matches) return;
    let raf = 0, visible = false;
    const update = () => {
      raf = 0;
      const r = o.getBoundingClientRect();
      // -1 (photo above the middle of the screen) to 1 (below); the shift stays inside the 18% zoom margin.
      const p = Math.max(-1, Math.min(1, (r.top + r.height / 2 - window.innerHeight / 2) / (window.innerHeight / 2 + r.height / 2)));
      const offset = -p * Math.min(r.height * strength * 0.6, r.height * 0.08);
      i.style.transform = `translate3d(0, ${offset.toFixed(1)}px, 0) scale(1.18)`;
    };
    const onScroll = () => { if (visible && !raf) raf = requestAnimationFrame(update); };
    const io = new IntersectionObserver(([e]) => { visible = e.isIntersecting; if (visible) onScroll(); });
    io.observe(o);
    window.addEventListener('scroll', onScroll, { passive: true });
    window.addEventListener('resize', onScroll);
    i.style.transform = 'scale(1.18)';
    update();
    return () => { io.disconnect(); window.removeEventListener('scroll', onScroll); window.removeEventListener('resize', onScroll); cancelAnimationFrame(raf); };
  }, [strength]);
  return (
    <div ref={outer} className={`overflow-hidden ${className}`}>
      <div ref={inner} className="w-full h-full will-change-transform">{children}</div>
    </div>
  );
}
