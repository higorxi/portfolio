"use client";
import { BadgeCheck, Boxes, PlugZap, ShoppingBag, Wallet, type LucideIcon } from "lucide-react";
import { useEffect, useState } from "react";
import { Parallax } from "./parallax";

type Msg =
  | { kind: "text"; from: "brand" | "client"; text: string }
  | { kind: "wallet"; value: string }
  | { kind: "products"; items: { name: string; price: string }[] };

type Step = { title: string; layer: string; mine: string; Icon: LucideIcon; msgs: Msg[] };

// Fluxo ilustrativo: nomes, produtos e valores são fictícios.
const steps: Step[] = [
  {
    title: "A cliente compra na loja",
    layer: "Integrações",
    mine: "O pedido chega por webhook e fila e é sincronizado em segundos, sem duplicar nem perder dado.",
    Icon: PlugZap,
    msgs: [{ kind: "text", from: "brand", text: "Oi, Marina! Seu pedido foi confirmado. Obrigada pela compra! 🛍️" }],
  },
  {
    title: "Ela ganha crédito para voltar",
    layer: "Cashback",
    mine: "Sou responsável pelo produto: do crédito na carteira ao resgate no checkout.",
    Icon: Wallet,
    msgs: [
      { kind: "text", from: "brand", text: "Você ganhou cashback para usar na sua próxima compra 🎁" },
      { kind: "wallet", value: "R$ 18,00" },
    ],
  },
  {
    title: "Recebe sugestões do catálogo",
    layer: "Catálogo",
    mine: "Sou responsável pelo produto: o catálogo da loja sincronizado e pronto para virar mensagem.",
    Icon: Boxes,
    msgs: [
      { kind: "text", from: "brand", text: "Separamos peças que combinam com o que você levou:" },
      { kind: "products", items: [{ name: "Tênis urbano", price: "R$ 289" }, { name: "Jaqueta leve", price: "R$ 349" }] },
    ],
  },
  {
    title: "Volta e compra de novo",
    layer: "Receita atribuída",
    mine: "A nova venda volta atribuída à mensagem que a gerou, e a loja enxerga o resultado.",
    Icon: ShoppingBag,
    msgs: [
      { kind: "text", from: "client", text: "Quero o tênis! 😍" },
      { kind: "text", from: "brand", text: "Pronto! Seu cashback já foi aplicado no carrinho ✅" },
    ],
  },
];

function Bubble({ m }: { m: Msg }) {
  const base = "bubble max-w-[85%] rounded-xl px-3 py-2 text-[13px] leading-snug shadow-sm";
  if (m.kind === "text")
    return <div className={`${base} ${m.from === "client" ? "ml-auto bg-[#D7F5C4]" : "bg-white"}`}>{m.text}</div>;
  if (m.kind === "wallet")
    return (
      <div className={`${base} flex items-center gap-3 bg-white`}>
        <span className="grid size-9 place-items-center rounded-full bg-cobalt text-white"><Wallet size={18} /></span>
        <div><p className="text-[11px] text-ink/60">Saldo de cashback</p><p className="text-lg font-bold">{m.value}</p></div>
      </div>
    );
  return (
    <div className="bubble grid max-w-[92%] grid-cols-2 gap-2 rounded-xl bg-white p-2 shadow-sm">
      {m.items.map((i) => (
        <div key={i.name} className="rounded-lg bg-sky p-2">
          <div className="mb-2 aspect-[4/3] rounded-md bg-gradient-to-br from-cobalt/25 to-cobalt/5" />
          <p className="text-[12px] font-semibold">{i.name}</p>
          <p className="text-[12px] text-ink/60">{i.price}</p>
        </div>
      ))}
    </div>
  );
}

export function FlowDemo() {
  const [active, setActive] = useState(0);
  const [auto, setAuto] = useState(true);

  useEffect(() => {
    if (!auto || window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;
    const t = setInterval(() => setActive((a) => (a + 1) % steps.length), 4500);
    return () => clearInterval(t);
  }, [auto]);

  const msgs = steps.slice(0, active + 1).flatMap((s) => s.msgs);

  return (
    <div className="grid items-center gap-12 md:grid-cols-[minmax(0,6fr)_minmax(0,5fr)] md:gap-16">
      <div>
        <h3 className="display text-4xl md:text-5xl">O que a cliente final vê, e onde eu entro</h3>
        <ol role="tablist" aria-label="Etapas do fluxo" className="mt-8 divide-y divide-rule border-y border-rule">
          {steps.map((s, i) => (
            <li key={s.title}>
              <button
                role="tab"
                aria-selected={active === i}
                onClick={() => { setActive(i); setAuto(false); }}
                className="flex w-full gap-4 py-5 text-left"
              >
                <span className={`grid size-11 shrink-0 place-items-center rounded-full transition-colors ${active === i ? "bg-cobalt text-white" : "bg-sky text-cobalt"}`}>
                  <s.Icon size={22} strokeWidth={1.75} />
                </span>
                <span>
                  <span className={`block text-xl font-bold tracking-tight transition-colors ${active === i ? "text-ink" : "text-ink/50"}`}>{s.title}</span>
                  {active === i && (
                    <span className="mt-2 block leading-relaxed text-ink/75">
                      <span className="mr-2 inline-flex items-center gap-1 rounded-full bg-sky px-2.5 py-0.5 text-xs font-semibold text-cobalt"><BadgeCheck size={13} />{s.layer}</span>
                      {s.mine}
                    </span>
                  )}
                </span>
              </button>
            </li>
          ))}
        </ol>
      </div>

      <Parallax speed={0.06} className="mx-auto w-full max-w-[300px]">
        <div className="rounded-[2.4rem] bg-ink p-2.5 shadow-[0_40px_80px_-30px_rgba(37,54,240,0.55)]">
          <div className="overflow-hidden rounded-[1.9rem] bg-[#E6ECFA]">
            <div className="flex items-center gap-3 bg-white px-4 py-3">
              <span className="grid size-9 place-items-center rounded-full bg-cobalt text-sm font-bold text-white">L</span>
              <div><p className="flex items-center gap-1 text-sm font-semibold">Loja exemplo <BadgeCheck size={14} className="text-cobalt" /></p><p className="text-[11px] text-ink/50">conta comercial</p></div>
            </div>
            <div className="flex h-[420px] flex-col justify-end gap-2 overflow-hidden p-3" aria-live="polite">
              {msgs.map((m, i) => <Bubble key={i} m={m} />)}
            </div>
          </div>
        </div>
        <p className="mt-4 text-center text-xs text-ink/50">Fluxo ilustrativo, com dados fictícios.</p>
      </Parallax>
    </div>
  );
}
