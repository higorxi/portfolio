import { Github, Linkedin, Mail, MapPin } from "lucide-react";
import { highlights, profile } from "@/content/data";

export function Hero() {
  return (
    <section className="relative overflow-hidden">
      <div aria-hidden className="pointer-events-none absolute -top-40 left-1/2 h-[500px] w-[800px] -translate-x-1/2 rounded-full bg-accent/10 blur-[120px]" />
      <div className="section relative pt-24 md:pt-36">
        <p className="eyebrow">{profile.role}</p>
        <h1 className="mt-5 max-w-3xl text-4xl font-semibold leading-[1.1] tracking-tight text-white sm:text-6xl">
          Construo produtos que <span className="text-accent">escalam</span>, do banco de dados ao pixel.
        </h1>
        <p className="mt-6 max-w-2xl text-lg leading-relaxed text-muted">{profile.summary}</p>

        <div className="mt-8 flex flex-wrap items-center gap-3">
          <a href="#contato" className="inline-flex items-center gap-2 rounded-md bg-accent px-5 py-2.5 text-sm font-medium text-bg transition-opacity hover:opacity-90">
            <Mail size={16} /> Vamos conversar
          </a>
          <a href="#projetos" className="rounded-md border border-line px-5 py-2.5 text-sm text-white transition-colors hover:border-zinc-500">
            Ver projetos
          </a>
          <div className="ml-1 flex items-center gap-1 text-muted">
            <a href={profile.github} target="_blank" rel="noreferrer" aria-label="GitHub" className="rounded-md p-2 hover:text-white"><Github size={20} /></a>
            <a href={profile.linkedin} target="_blank" rel="noreferrer" aria-label="LinkedIn" className="rounded-md p-2 hover:text-white"><Linkedin size={20} /></a>
          </div>
        </div>

        <p className="mt-6 flex items-center gap-2 text-sm text-muted"><MapPin size={14} /> {profile.location}</p>

        <dl className="mt-14 grid gap-px overflow-hidden rounded-xl border border-line bg-line sm:grid-cols-3">
          {highlights.map((h) => (
            <div key={h.label} className="bg-surface p-5">
              <dt className="font-mono text-[11px] uppercase tracking-widest text-muted">{h.label}</dt>
              <dd className="mt-2 text-sm text-white">{h.value}</dd>
            </div>
          ))}
        </dl>
      </div>
    </section>
  );
}
