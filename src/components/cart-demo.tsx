"use client";
import { useEffect, useState } from "react";
import { CreditCard, Loader2, MessageCircle, ShoppingBag, ShoppingCart, X } from "lucide-react";

// Cena ilustrativa e automática de carrinho abandonado: loja fictícia, nenhum dado real.
const steps = [
  { label: "Cliente adiciona ao carrinho", ms: 1600 },
  { label: "Segue para o checkout", ms: 1800 },
  { label: "Sai sem pagar", ms: 1400 },
  { label: "Detectando carrinho abandonado", ms: 2000 },
  { label: "Mensagem enviada", ms: 3800 },
  { label: "Compra recuperada", ms: 2600 },
];

export function CartDemo() {
  const [i, setI] = useState(0);
  const [hidden, setHidden] = useState(false);

  useEffect(() => {
    if (hidden || window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;
    const t = setTimeout(() => setI((n) => (n + 1) % steps.length), steps[i].ms);
    return () => clearTimeout(t);
  }, [i, hidden]);

  if (hidden) return null;
  const atCheckout = i >= 1;

  return (
    <aside aria-label="Exemplo ilustrativo de carrinho abandonado" className="fixed bottom-5 right-5 z-[999] hidden w-80 rounded-2xl bg-white p-4 text-ink shadow-[0_20px_50px_-20px_rgba(10,13,36,0.6)] ring-1 ring-rule lg:block">
      <div className="flex items-center justify-between text-sm">
        <p className="font-semibold">Loja Demo</p>
        <button onClick={() => setHidden(true)} aria-label="Fechar exemplo" className="text-ink/50 hover:text-ink"><X size={16} /></button>
      </div>

      <div className="relative mt-3 flex items-center justify-between rounded-xl bg-sky px-4 py-5 text-cobalt">
        <ShoppingBag size={30} strokeWidth={1.5} aria-hidden />
        <span className="absolute left-1/2 top-1/2 h-px w-[45%] -translate-x-1/2 border-t border-dashed border-cobalt/40" aria-hidden />
        <CreditCard size={30} strokeWidth={1.5} aria-hidden className={i === 3 ? "opacity-40" : ""} />
        <ShoppingCart size={26} aria-hidden className={`absolute top-1/2 -translate-y-1/2 rounded-full bg-white p-1.5 text-signal shadow transition-all duration-[1400ms] ease-in-out ${atCheckout ? "left-[calc(100%-4.5rem)]" : "left-12"} ${i >= 3 ? "opacity-0" : ""}`} />
        {i === 3 && <Loader2 size={24} className="absolute right-4 top-1/2 -mt-3 animate-spin" aria-hidden />}
      </div>

      <p className="mt-3 text-sm text-ink/60" aria-live="off">{steps[i].label}</p>

      {i >= 4 && (
        <div key={i} className="bubble mt-3 rounded-xl rounded-tl-sm bg-[#e7f7ec] p-3 text-sm">
          <p className="flex items-center gap-1.5 font-semibold"><MessageCircle size={14} className="text-[#25a244]" aria-hidden />WhatsApp</p>
          <p className="mt-1 leading-snug">{i === 4 ? "Você deixou algo no carrinho. Volte agora e ganhe R$ 10 de cashback." : "Pedido confirmado. R$ 10 de cashback creditado."}</p>
        </div>
      )}
    </aside>
  );
}
