"use client";
import { useEffect, useRef } from "react";

// Desloca o elemento em relação ao scroll. speed 0.1 = move 10% da distância ao centro da tela.
export function Parallax({ speed = 0.1, className, children }: { speed?: number; className?: string; children: React.ReactNode }) {
  const ref = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const el = ref.current;
    if (!el || window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;
    let raf = 0;
    const update = () => {
      raf = 0;
      const r = el.getBoundingClientRect();
      el.style.transform = `translate3d(0, ${-(r.top + r.height / 2 - window.innerHeight / 2) * speed}px, 0)`;
    };
    const onScroll = () => { raf ||= requestAnimationFrame(update); };
    update();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => { window.removeEventListener("scroll", onScroll); cancelAnimationFrame(raf); };
  }, [speed]);

  return <div ref={ref} className={className}>{children}</div>;
}
