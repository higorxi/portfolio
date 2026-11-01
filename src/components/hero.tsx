import { CheckCircle2, MessageCircle, Package, ShoppingCart, Tag, Wallet } from "lucide-react";
import { logs, profile, stats } from "@/content/data";
import { Parallax } from "./parallax";

// Fundo da hero: grade de pontos que some nas bordas e ícones de e-commerce à deriva.
const floaters = [
  { Icon: ShoppingCart, cls: "left-[6%] top-[14%]", size: 64, r: "-12deg", d: "0s" },
  { Icon: Package, cls: "left-[44%] top-[6%]", size: 56, r: "10deg", d: "-2s" },
  { Icon: MessageCircle, cls: "right-[8%] top-[34%]", size: 72, r: "8deg", d: "-4s" },
  { Icon: Tag, cls: "left-[30%] top-[52%]", size: 48, r: "-8deg", d: "-1s" },
];

function Backdrop() {
  return (
    <div aria-hidden className="pointer-events-none absolute inset-0 -z-10 overflow-hidden">
      <div className="absolute inset-0 opacity-60 [background-image:radial-gradient(rgba(255,255,255,0.35)_1px,transparent_1px)] [background-size:28px_28px] [mask-image:radial-gradient(ellipse_at_50%_30%,black_20%,transparent_75%)]" />
      {floaters.map(({ Icon, cls, size, r, d }, i) => (
        <Icon key={i} size={size} strokeWidth={1} className={`drift absolute text-white/15 ${cls}`} style={{ "--r": r, animationDelay: d } as React.CSSProperties} />
      ))}
    </div>
  );
}

export function Hero() {
  return (
    <section className="relative isolate bg-cobalt pb-0 pt-16 text-white md:pt-24">
      <Backdrop />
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

      <div className="wrap">
        <dl className="mt-14 grid grid-cols-2 gap-x-8 gap-y-6 border-t border-white/30 pt-6 md:grid-cols-4">
          {stats.map((s) => (
            <div key={s.label}>
              <dt className="display text-3xl md:text-4xl">{s.value}</dt>
              <dd className="mt-1.5 text-sm text-white/75">{s.label}</dd>
            </div>
          ))}
        </dl>
      </div>

      {/* O painel invade a seção seguinte: é o único momento "fora da grade" da página */}
      <div className="wrap relative mt-14 translate-y-16 md:translate-y-24">
        {/* Cartões flutuantes, em escala diferente de scroll, como camadas de profundidade */}
        <Parallax speed={0.16} className="absolute -top-24 right-10 z-10 hidden md:block">
          <div className="-rotate-3 rounded-xl bg-white p-4 text-ink shadow-[0_20px_50px_-20px_rgba(10,13,36,0.6)]">
            <p className="flex items-center gap-2 text-sm font-semibold"><CheckCircle2 size={18} className="text-cobalt" />Pedido sincronizado</p>
            <p className="mt-1 text-xs text-ink/55">em menos de um segundo</p>
          </div>
        </Parallax>
        <Parallax speed={0.1} className="absolute -top-8 right-60 z-10 hidden lg:block">
          <div className="rotate-2 rounded-xl bg-white p-4 text-ink shadow-[0_20px_50px_-20px_rgba(10,13,36,0.6)]">
            <p className="flex items-center gap-2 text-sm font-semibold"><Wallet size={18} className="text-signal" />Cashback creditado</p>
            <p className="mt-1 text-xs text-ink/55">carteira atualizada</p>
          </div>
        </Parallax>
        <figure className="overflow-hidden rounded-lg bg-ink shadow-[0_30px_80px_-30px_rgba(10,13,36,0.7)]" aria-label="Exemplo ilustrativo de logs">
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
        </figure>
      </div>
    </section>
  );
}
