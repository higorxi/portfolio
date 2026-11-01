import Image from "next/image";
import { ArrowUpRight } from "lucide-react";
import { featured, others, type Project } from "@/content/data";

function Cover({ p }: { p: Project }) {
  if (p.media)
    return (
      <video className="aspect-video w-full object-cover object-top" autoPlay muted loop playsInline preload="none"
        poster={`/assets/media/${p.media}.jpg`} aria-label={`Demonstração de ${p.title}`}>
        <source src={`/assets/media/${p.media}.mp4`} type="video/mp4" />
      </video>
    );
  return <Image src={p.image!} alt={`Captura de ${p.title}`} width={960} height={540} className="aspect-video w-full object-cover object-top" />;
}

export function Projects() {
  return (
    <section id="projetos" className="section">
      <p className="eyebrow">Projetos</p>
      <h2 className="h2">Trabalhos em produção</h2>
      <div className="mt-12 grid gap-6 md:grid-cols-2">
        {featured.map((p, i) => (
          <article key={p.title} className={`group overflow-hidden rounded-xl border border-line bg-surface transition-colors hover:border-zinc-600 ${i === 0 ? "md:col-span-2" : ""}`}>
            <div className="overflow-hidden border-b border-line"><Cover p={p} /></div>
            <div className="p-6">
              <p className="font-mono text-xs text-accent">{p.kicker}</p>
              <h3 className="mt-2 flex items-center justify-between text-xl font-medium text-white">
                {p.title}
                {p.url && (
                  <a href={p.url} target="_blank" rel="noreferrer" aria-label={`Abrir ${p.title}`} className="text-muted transition-colors hover:text-accent">
                    <ArrowUpRight size={20} />
                  </a>
                )}
              </h3>
              <p className="mt-3 text-[15px] leading-relaxed text-zinc-400">{p.description}</p>
              <div className="mt-4 flex flex-wrap gap-2">{p.stack.map((s) => <span key={s} className="tag">{s}</span>)}</div>
            </div>
          </article>
        ))}
      </div>

      <h3 className="mt-14 font-mono text-xs uppercase tracking-widest text-muted">Outros</h3>
      <ul className="mt-4 divide-y divide-line border-y border-line">
        {others.map((o) => (
          <li key={o.title}>
            <a href={o.url} target="_blank" rel="noreferrer" className="flex items-center justify-between gap-4 py-4 text-sm transition-colors hover:text-accent">
              <span className="text-white">{o.title}</span>
              <span className="hidden text-muted sm:block">{o.note}</span>
              <ArrowUpRight size={16} className="shrink-0 text-muted" />
            </a>
          </li>
        ))}
      </ul>
    </section>
  );
}
