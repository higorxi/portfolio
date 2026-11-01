import { work } from "@/content/data";

export function Revi() {
  return (
    <section id="revi" className="wrap pb-24 pt-44 md:pb-32 md:pt-56">
      <div className="grid gap-12 md:grid-cols-[minmax(0,5fr)_minmax(0,7fr)] md:gap-20">
        <div>
          <h2 className="display text-5xl md:text-6xl">O que faço na Revi</h2>
          <p className="mt-6 max-w-sm text-lg leading-relaxed text-ink/70">
            A Revi automatiza o marketing de centenas de e-commerces pelo WhatsApp. Eu cuido do que acontece entre o clique de compra e a mensagem certa.
          </p>
        </div>
        <dl className="divide-y divide-rule border-y border-rule">
          {work.map((w) => (
            <div key={w.title} className="py-6 md:py-7">
              <dt className="text-xl font-bold tracking-tight md:text-2xl">{w.title}</dt>
              <dd className="mt-2 max-w-[60ch] leading-relaxed text-ink/75">{w.text}</dd>
            </div>
          ))}
        </dl>
      </div>
    </section>
  );
}
