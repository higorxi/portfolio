"use client";
import { useEffect, useState } from "react";
import { profile } from "@/content/data";

const links = [
  ["Sobre", "/#revi"],
  ["Trajetória", "/#trajetoria"],
  ["Projetos", "/#projetos"],
  ["Blog", "/blog"],
  ["Contato", "/#contato"],
];

export function Header() {
  const [active, setActive] = useState("");

  // Destaca o link da seção que está na tela.
  useEffect(() => {
    const ids = links.filter(([, h]) => h.startsWith("/#")).map(([, h]) => h.slice(2));
    const obs = new IntersectionObserver(
      (entries) => entries.forEach((e) => e.isIntersecting && setActive(e.target.id)),
      { rootMargin: "-40% 0px -55% 0px" },
    );
    ids.forEach((id) => { const el = document.getElementById(id); if (el) obs.observe(el); });
    return () => obs.disconnect();
  }, []);

  return (
    <header className="sticky top-0 z-50 h-0">
      <div className="wrap pt-4">
        <nav aria-label="Principal" className="relative flex items-center justify-between rounded-full bg-ink/55 py-2 pl-3 pr-2 text-white shadow-[0_10px_40px_-15px_rgba(10,13,36,0.7)] ring-1 ring-white/20 backdrop-blur-xl">
          <a href="/" className="flex items-center gap-2.5 font-bold tracking-tight">
            <span aria-hidden className="grid size-9 place-items-center rounded-full bg-white text-sm font-extrabold text-cobalt">HG</span>
            <span className="hidden sm:inline">{profile.name}</span>
          </a>
          <ul className="hidden items-center gap-1 text-sm md:flex">
            {links.map(([label, href]) => {
              const on = active && href === `/#${active}`;
              return (
                <li key={href}>
                  <a href={href} aria-current={on ? "true" : undefined} className={`rounded-full px-4 py-2 transition-colors ${on ? "bg-white/20 text-white" : "text-white/70 hover:bg-white/10 hover:text-white"}`}>{label}</a>
                </li>
              );
            })}
          </ul>
          <div className="flex items-center gap-2">
            <details className="group relative md:hidden">
              <summary className="cursor-pointer list-none rounded-full px-4 py-2 text-sm text-white/80 marker:hidden hover:bg-white/10">Menu</summary>
              <ul className="absolute right-0 top-12 w-44 rounded-2xl bg-ink/90 p-2 text-sm ring-1 ring-white/20 backdrop-blur-xl">
                {links.map(([label, href]) => (
                  <li key={href}><a href={href} className="block rounded-xl px-3 py-2 hover:bg-white/10">{label}</a></li>
                ))}
              </ul>
            </details>
            <a href={profile.cv} target="_blank" rel="noreferrer" className="rounded-full bg-white px-5 py-2 text-sm font-semibold text-ink transition-colors hover:bg-signal">
              Currículo
            </a>
          </div>
        </nav>
      </div>
    </header>
  );
}
