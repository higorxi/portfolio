import { CheckCircle2, Wallet } from "lucide-react";
import { logs, profile, stats } from "@/content/data";
import { NodeMesh } from "./node-mesh";

// Fundo da hero: grade de pontos que some nas bordas.
function Backdrop() {
  return (
    <div aria-hidden className="pointer-events-none absolute inset-0 -z-10 overflow-hidden">
      <div className="absolute inset-0 opacity-60 [background-image:radial-gradient(rgba(255,255,255,0.35)_1px,transparent_1px)] [background-size:28px_28px] [mask-image:radial-gradient(ellipse_at_50%_30%,black_20%,transparent_75%)]" />
    </div>
  );
}

export function Hero() {
  return (
    <section className="relative isolate bg-cobalt pb-0 pt-16 text-white md:pt-24">
      <Backdrop />
      <NodeMesh />
      <div className="wrap md:mt-[7rem]">
       <div className="glass rounded-[2rem] px-6 py-8 ring-1 ring-white/30 md:px-12 md:py-12">
        <h1 className="display text-[clamp(2.4rem,6.4vw,6.2rem)]">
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

        <dl className="mt-14 grid grid-cols-2 gap-x-8 gap-y-6 border-t border-white/30 pt-6 md:grid-cols-4">
          {stats.map((s) => (
            <div key={s.label}>
              <dt className="display text-3xl md:text-4xl">{s.value}</dt>
              <dd className="mt-1.5 text-sm text-white/75">{s.label}</dd>
            </div>
          ))}
        </dl>
       </div>
      </div>

      {/* O painel invade a seção seguinte: é o único momento "fora da grade" da página */}
      <div className="wrap relative mt-14 translate-y-16 md:translate-y-24">
        <figure className="relative overflow-hidden rounded-lg bg-ink shadow-[0_30px_80px_-30px_rgba(10,13,36,0.7)]" aria-label="Exemplo ilustrativo de logs">
          <div className="flex items-center gap-1.5 border-b border-white/10 px-5 py-3" aria-hidden>
            <span className="size-2.5 rounded-full bg-white/20" /><span className="size-2.5 rounded-full bg-white/20" /><span className="size-2.5 rounded-full bg-white/20" />
            <span className="ml-3 font-mono text-xs text-[#8C95C9]">logs</span>
          </div>
          <ol className="space-y-2 overflow-x-auto p-5 font-mono text-[12px] leading-snug md:p-6 md:text-[13px]">
            {logs.map((l, i) => (
              <li key={l.t} className="trace-line flex min-w-max gap-x-4 whitespace-nowrap" style={{ "--i": i } as React.CSSProperties}>
                <span className="text-[#8C95C9]">{l.t}</span>
                <span className={`w-10 ${l.level === "WARN" ? "text-signal" : "text-white/50"}`}>{l.level}</span>
                <span className="w-16 text-white">{l.svc}</span>
                <span className="w-60 text-white/90 md:w-72">{l.msg}</span>
                <span className="text-[#8C95C9]">{l.meta}</span>
              </li>
            ))}
            <li aria-hidden className="trace-caret text-signal">_</li>
          </ol>
          {/* Toasts do terminal: aparecem quando a linha correspondente é impressa */}
          <div aria-hidden className="absolute right-5 top-14 hidden flex-col gap-2 md:flex">
            {[
              { Icon: CheckCircle2, color: "text-sky", title: "Pedido sincronizado", text: "em menos de um segundo", delay: 2.2 },
              { Icon: Wallet, color: "text-signal", title: "Cashback creditado", text: "carteira atualizada", delay: 3.9 },
            ].map(({ Icon, color, title, text, delay }) => (
              <div key={title} className="bubble flex w-60 items-start gap-3 rounded-lg bg-white/10 px-4 py-3 ring-1 ring-white/15 backdrop-blur-md" style={{ animationDelay: `${delay}s` }}>
                <Icon size={18} className={`mt-0.5 shrink-0 ${color}`} />
                <div><p className="text-sm font-semibold text-white">{title}</p><p className="text-xs text-white/60">{text}</p></div>
              </div>
            ))}
          </div>
        </figure>
      </div>
    </section>
  );
}
