import { profile, trace } from "@/content/data";

export function Hero() {
  return (
    <section className="bg-cobalt pb-0 pt-16 text-white md:pt-24">
      <div className="wrap">
        <h1 className="display text-[clamp(2.4rem,8.2vw,7.5rem)]">
          <span className="block">A compra vira evento.</span>
          <span className="block">O evento vira recompra.</span>
        </h1>
        <div className="mt-10 grid gap-8 md:grid-cols-[1fr_auto] md:items-end">
          <p className="max-w-xl text-lg leading-relaxed text-white/85 md:text-xl">{profile.summary}</p>
          <div className="flex flex-wrap gap-3">
            <a href="#revi" className="rounded-full bg-white px-6 py-3 font-semibold text-ink transition-colors hover:bg-signal">Ver o que construo</a>
            <a href="#contato" className="rounded-full border border-white/50 px-6 py-3 font-semibold transition-colors hover:bg-white/10">Falar comigo</a>
          </div>
        </div>
      </div>

      {/* O painel invade a seção seguinte: é o único momento "fora da grade" da página */}
      <div className="wrap mt-12 translate-y-16 md:translate-y-20">
        <figure className="overflow-hidden rounded-lg bg-ink shadow-[0_30px_80px_-30px_rgba(10,13,36,0.7)]">
          <ol className="space-y-3 p-5 font-mono text-[13px] leading-snug md:p-8 md:text-[15px]">
            {trace.map((l, i) => (
              <li key={l.ev} className="trace-line grid grid-cols-[4.5rem_1fr] gap-x-4 md:grid-cols-[6rem_14rem_1fr]" style={{ "--i": i } as React.CSSProperties}>
                <span className="text-signal">{l.t}</span>
                <span className="text-white">{l.ev}</span>
                <span className="col-start-2 text-[#8C95C9] md:col-start-auto">{l.detail}</span>
              </li>
            ))}
            <li aria-hidden className="trace-caret text-signal">_</li>
          </ol>
          <figcaption className="border-t border-white/10 px-5 py-3 text-xs text-[#8C95C9] md:px-8">
            Exemplo ilustrativo do caminho de um pedido dentro da Revi.
          </figcaption>
        </figure>
      </div>
    </section>
  );
}
