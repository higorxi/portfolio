import { before, education, jobs } from "@/content/data";

export function Experience() {
  return (
    <section id="trajetoria" className="bg-ink py-24 text-paper md:py-32">
      <div className="wrap">
        <h2 className="display text-5xl md:text-6xl">Trajetória</h2>
        <ol className="relative mt-14 space-y-14 border-l border-white/20 pl-7 md:ml-[11rem] md:pl-12">
          {jobs.map((job) => (
            <li key={job.company} className="relative">
              <span aria-hidden className="absolute -left-[33px] top-2.5 size-2.5 rounded-full bg-signal md:-left-[53px]" />
              <p className="text-sm text-paper/60 md:absolute md:-left-[calc(11rem+3rem)] md:top-1.5 md:w-40 md:text-right">
                {job.when}
              </p>
              <h3 className="text-2xl font-bold tracking-tight md:text-3xl">{job.company}</h3>
              {job.summary && <p className="mt-1 text-paper/70">{job.summary}</p>}
              <ul className="mt-3 space-y-1">
                {job.roles.map((r) => (
                  <li key={r.title} className="text-paper">
                    {r.title} <span className="text-paper/55">({r.period})</span>
                  </li>
                ))}
              </ul>
              <ul className="mt-4 max-w-[62ch] list-disc space-y-2 pl-5 leading-relaxed text-paper/80 marker:text-signal">
                {job.bullets.map((b) => <li key={b}>{b}</li>)}
              </ul>
            </li>
          ))}
        </ol>
        <div className="mt-16 grid gap-6 border-t border-white/15 pt-10 text-paper/75 md:ml-[11rem] md:grid-cols-2 md:pl-12">
          <p className="max-w-[48ch] leading-relaxed">{before}</p>
          <p className="leading-relaxed">
            <span className="font-semibold text-paper">{education.course}</span>, {education.school}, {education.period}.
          </p>
        </div>
      </div>
    </section>
  );
}
