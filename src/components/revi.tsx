import { Boxes, PlugZap, ScanLine, Wallet } from "lucide-react";
import { SiShopify, SiVtex, SiWoocommerce } from "react-icons/si";
import { owns, stats } from "@/content/data";

const icons = { catalog: Boxes, wallet: Wallet, plug: PlugZap, tag: ScanLine } as const;
const platforms = [
  { name: "Shopify", Icon: SiShopify },
  { name: "VTEX", Icon: SiVtex },
  { name: "WooCommerce", Icon: SiWoocommerce },
];

export function Revi() {
  return (
    <section id="revi" className="wrap pb-24 pt-44 md:pb-32 md:pt-56">
      <h2 className="display text-5xl md:text-6xl">Na Revi desde 2025</h2>

      <dl className="mt-12 grid grid-cols-2 gap-x-8 gap-y-10 border-t-2 border-cobalt pt-8 lg:grid-cols-5">
        {stats.map((s) => (
          <div key={s.label}>
            <dt className="display break-words text-4xl text-cobalt lg:text-[2.1rem] xl:text-4xl">{s.value}</dt>
            <dd className="mt-3 text-sm leading-snug text-ink/70">{s.label}</dd>
          </div>
        ))}
      </dl>

      <div className="mt-20 grid gap-12 md:grid-cols-[minmax(0,5fr)_minmax(0,6fr)] md:gap-16">
        <div>
          <ul className="space-y-7">
            {owns.map((o) => {
              const Icon = icons[o.icon as keyof typeof icons];
              return (
                <li key={o.title} className="flex gap-4">
                  <span className="grid size-11 shrink-0 place-items-center rounded-full bg-sky text-cobalt"><Icon size={22} strokeWidth={1.75} /></span>
                  <div>
                    <h3 className="text-xl font-bold tracking-tight">{o.title}</h3>
                    <p className="mt-1 leading-relaxed text-ink/70">{o.text}</p>
                  </div>
                </li>
              );
            })}
          </ul>
          <ul className="mt-10 flex flex-wrap items-center gap-x-6 gap-y-3 border-t border-rule pt-6 text-ink/70">
            {platforms.map(({ name, Icon }) => (
              <li key={name} className="flex items-center gap-2 text-sm"><Icon size={20} aria-hidden />{name}</li>
            ))}
            <li className="text-sm font-semibold text-ink">e mais de 30 integrações</li>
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
    </section>
  );
}
