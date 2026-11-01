"use client";
import Image from "next/image";
import { useState } from "react";
import { projects, stack, type Project } from "@/content/data";

function Media({ p, className = "" }: { p: Project; className?: string }) {
  const base = `aspect-video w-full rounded-md border border-rule bg-white object-cover object-top ${className}`;
  if (p.media)
    return (
      <video key={p.media} className={base} autoPlay muted loop playsInline poster={`/assets/media/${p.media}.jpg`} aria-label={`Demonstração de ${p.title}`}>
        <source src={`/assets/media/${p.media}.mp4`} type="video/mp4" />
      </video>
    );
  return <Image src={p.image!} alt={`Captura de ${p.title}`} width={960} height={540} className={base} />;
}

export function Projects() {
  const [active, setActive] = useState(0);

  return (
    <section id="projetos" className="wrap py-24 md:py-32">
      <h2 className="display text-5xl md:text-6xl">Projetos no ar</h2>
      <div className="mt-14 grid gap-12 md:grid-cols-[minmax(0,6fr)_minmax(0,5fr)] md:gap-16">
        <ul className="divide-y divide-rule border-y border-rule">
          {projects.map((p, i) => (
            <li key={p.title} onMouseEnter={() => setActive(i)} onFocus={() => setActive(i)}>
              <a href={p.url} target="_blank" rel="noreferrer" className="group block py-7">
                <h3 className={`text-3xl font-bold tracking-tight transition-colors md:text-4xl ${active === i ? "text-cobalt" : "md:text-ink/45"}`}>
                  {p.title}
                </h3>
                <p className="mt-2 max-w-[56ch] leading-relaxed text-ink/75">{p.text}</p>
                <p className="mt-2 text-sm text-ink/55">{p.stack}</p>
                <Media p={p} className="mt-5 md:hidden" />
              </a>
            </li>
          ))}
        </ul>
        <div className="relative hidden md:block">
          <div className="sticky top-24">
            <Media p={projects[active]} />
            <p className="mt-3 text-sm text-ink/55">{projects[active].title}</p>
          </div>
        </div>
      </div>

      <h3 className="mt-24 text-2xl font-bold tracking-tight">Com o que eu trabalho</h3>
      <dl className="mt-6 grid gap-x-12 gap-y-5 sm:grid-cols-2">
        {stack.map((g) => (
          <div key={g.group} className="border-t border-rule pt-4">
            <dt className="font-semibold">{g.group}</dt>
            <dd className="mt-1 leading-relaxed text-ink/70">{g.items}</dd>
          </div>
        ))}
      </dl>
    </section>
  );
}
