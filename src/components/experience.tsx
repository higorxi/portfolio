import { jobs } from "@/content/data";

export function Experience() {
  return (
    <section id="experiencia" className="section">
      <p className="eyebrow">Experiência</p>
      <h2 className="h2">Onde já deixei minha marca</h2>
      <ol className="mt-12 space-y-12">
        {jobs.map((job) => (
          <li key={job.company} className="grid gap-4 md:grid-cols-[200px_1fr] md:gap-10">
            <div>
              <h3 className="font-medium text-white">{job.company}</h3>
              <p className="mt-1 font-mono text-xs text-muted">{job.period}</p>
            </div>
            <div>
              <ul className="space-y-1">
                {job.roles.map((r) => (
                  <li key={r.title} className="flex flex-wrap items-baseline gap-x-3 text-sm">
                    <span className="text-white">{r.title}</span>
                    <span className="font-mono text-xs text-muted">{r.period}</span>
                  </li>
                ))}
              </ul>
              <ul className="mt-4 space-y-2.5 text-[15px] leading-relaxed text-zinc-400">
                {job.bullets.map((b) => (
                  <li key={b} className="relative pl-4 before:absolute before:left-0 before:top-[0.7em] before:h-px before:w-2 before:bg-accent">{b}</li>
                ))}
              </ul>
              <div className="mt-4 flex flex-wrap gap-2">
                {job.stack.map((s) => <span key={s} className="tag">{s}</span>)}
              </div>
            </div>
          </li>
        ))}
      </ol>
    </section>
  );
}
