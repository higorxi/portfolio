import { owns, stats } from "@/content/data";

export function Revi() {
  return (
    <section id="revi" className="wrap pb-24 pt-44 md:pb-32 md:pt-56">
      <div className="grid gap-12 md:grid-cols-[minmax(0,5fr)_minmax(0,6fr)] md:gap-16">
        <div>
          <h2 className="display text-5xl md:text-6xl">Na Revi desde 2025</h2>
          <ul className="mt-10 divide-y divide-rule border-y border-rule">
            {stats.map((s) => (
              <li key={s} className="py-5 text-2xl font-bold leading-tight tracking-tight md:text-[1.7rem]">{s}</li>
            ))}
          </ul>
        </div>
        <figure>
          <div className="overflow-hidden rounded-lg border border-rule bg-white shadow-[0_24px_60px_-30px_rgba(37,54,240,0.45)]">
            <div className="flex gap-1.5 border-b border-rule bg-sky px-4 py-3" aria-hidden>
              <span className="size-2.5 rounded-full bg-cobalt/30" /><span className="size-2.5 rounded-full bg-cobalt/30" /><span className="size-2.5 rounded-full bg-cobalt/30" />
            </div>
            <video className="aspect-[2/1] w-full object-cover object-top" autoPlay muted loop playsInline preload="metadata" poster="/assets/media/Revi.jpg" aria-label="Navegação pela plataforma da Revi">
              <source src="/assets/media/Revi.mp4" type="video/mp4" />
            </video>
          </div>
          <figcaption className="mt-3 text-sm text-ink/60">
            A plataforma onde trabalho: <a href="https://www.userevi.com/" target="_blank" rel="noreferrer" className="underline underline-offset-4 hover:text-cobalt">userevi.com</a>
          </figcaption>
        </figure>
      </div>

      <dl className="mt-16 grid gap-x-10 gap-y-8 sm:grid-cols-2 lg:grid-cols-4">
        {owns.map((o) => (
          <div key={o.title} className="border-t-2 border-cobalt pt-4">
            <dt className="text-xl font-bold tracking-tight">{o.title}</dt>
            <dd className="mt-2 leading-relaxed text-ink/70">{o.text}</dd>
          </div>
        ))}
      </dl>
    </section>
  );
}
