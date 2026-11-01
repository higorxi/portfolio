"use client";
import { Cpu, Layers, MessageCircle, Store, Webhook, Wallet, type LucideIcon } from "lucide-react";
import { useEffect, useRef, useState } from "react";

const nodes: { Icon: LucideIcon; title: string; text: string }[] = [
  { Icon: Store, title: "Lojas", text: "+30 integrações" },
  { Icon: Webhook, title: "Webhooks e polling", text: "dado chega de dois jeitos" },
  { Icon: Layers, title: "Filas", text: "absorvem os picos" },
  { Icon: Cpu, title: "Processamento", text: "em paralelo" },
  { Icon: Wallet, title: "Cashback e catálogo", text: "produtos que mantenho" },
  { Icon: MessageCircle, title: "WhatsApp", text: "a mensagem certa" },
];

const PEOPLE = 65;
const AT_ENTRY = 10;

export function Scale() {
  const ref = useRef<HTMLDivElement>(null);
  const [seen, setSeen] = useState(false);

  useEffect(() => {
    const el = ref.current;
    if (!el) return;
    const io = new IntersectionObserver(([e]) => e.isIntersecting && (setSeen(true), io.disconnect()), { threshold: 0.4 });
    io.observe(el);
    return () => io.disconnect();
  }, []);

  return (
    <div className="space-y-24">
      <div>
        <h3 className="display text-4xl md:text-5xl">Feito para aguentar o volume de amanhã</h3>
        <ol className="mt-10 grid gap-6 md:grid-cols-6 md:gap-3">
          {nodes.map(({ Icon, title, text }, i) => (
            <li key={title} className="relative flex items-start gap-4 md:flex-col md:items-center md:gap-3 md:text-center">
              <span className="relative z-10 grid size-14 shrink-0 place-items-center rounded-full bg-cobalt text-white shadow-[0_10px_30px_-10px_rgba(37,54,240,0.7)]"><Icon size={24} strokeWidth={1.75} /></span>
              {i < nodes.length - 1 && <span aria-hidden className="flow-line absolute left-7 top-14 h-[calc(100%+1.5rem)] w-0.5 md:left-[calc(50%+1.75rem)] md:top-7 md:h-0.5 md:w-[calc(100%-3.5rem+0.75rem)]" />}
              <div>
                <p className="font-bold leading-tight">{title}</p>
                <p className="mt-1 text-sm text-ink/60">{text}</p>
              </div>
            </li>
          ))}
        </ol>
      </div>

      <div ref={ref} className="grid items-center gap-10 md:grid-cols-[minmax(0,5fr)_minmax(0,6fr)] md:gap-16">
        <div>
          <h3 className="display text-4xl md:text-5xl">Crescendo junto com a empresa</h3>
          <p className="mt-5 max-w-[48ch] text-lg leading-relaxed text-ink/75">
            Entrei como a 10ª contratação e hoje a Revi está chegando a 65 pessoas. Passei por uma rodada de captação e acompanho de perto a evolução, a maximização e a escalabilidade da empresa, trabalhando com grandes marcas e muitos dados.
          </p>
        </div>
        <div>
          <ul className="grid grid-cols-[repeat(13,minmax(0,1fr))] gap-2" aria-label={`${AT_ENTRY} pessoas quando entrei, ${PEOPLE} hoje`}>
            {Array.from({ length: PEOPLE }, (_, i) => (
              <li
                key={i}
                className={`aspect-square rounded-full transition-all duration-500 ${i < AT_ENTRY ? "bg-signal" : seen ? "bg-cobalt" : "scale-50 bg-rule opacity-40"}`}
                style={{ transitionDelay: seen && i >= AT_ENTRY ? `${(i - AT_ENTRY) * 30}ms` : "0ms" }}
              />
            ))}
          </ul>
          <p className="mt-4 flex flex-wrap gap-x-6 gap-y-1 text-sm text-ink/70">
            <span className="flex items-center gap-2"><span className="size-3 rounded-full bg-signal" />10 quando entrei</span>
            <span className="flex items-center gap-2"><span className="size-3 rounded-full bg-cobalt" />quase 65 hoje</span>
          </p>
        </div>
      </div>
    </div>
  );
}
