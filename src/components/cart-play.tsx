"use client";
import { useEffect, useState } from "react";
import { Check, MessageCircle, ShoppingBag, ShoppingCart, X } from "lucide-react";

// Brincadeira ilustrativa: loja fictícia, nenhum dado real.
type Step = "closed" | "product" | "cart" | "checkout" | "left" | "message" | "done" | "paid";

const price = (n: number) => n.toLocaleString("pt-BR", { style: "currency", currency: "BRL" });

export function CartPlay() {
  const [step, setStep] = useState<Step>("closed");
  const [recovered, setRecovered] = useState(false);

  // Quem sai do checkout sem pagar recebe a mensagem de recuperação depois de uns segundos.
  useEffect(() => {
    if (step !== "left") return;
    const t = setTimeout(() => setStep("message"), 2800);
    return () => clearTimeout(t);
  }, [step]);

  const open = step !== "closed" && step !== "left" && step !== "message";
  const btn = "w-full rounded-full bg-cobalt px-5 py-3 text-sm font-semibold text-white transition-colors hover:bg-ink";

  return (
    <div className="fixed bottom-5 right-5 z-[999] flex flex-col items-end gap-3">
      {step === "message" && (
        <div role="status" className="bubble w-72 rounded-2xl rounded-br-sm bg-white p-4 text-ink shadow-[0_20px_50px_-20px_rgba(10,13,36,0.6)] ring-1 ring-rule">
          <p className="flex items-center gap-2 text-sm font-semibold"><MessageCircle size={16} className="text-[#25a244]" aria-hidden />Loja Demo, no WhatsApp</p>
          <p className="mt-2 text-sm leading-snug">Você deixou a Camiseta Cobalt no carrinho. Volte agora e ganhe {price(10)} de cashback.</p>
          <button onClick={() => { setRecovered(true); setStep("checkout"); }} className={`${btn} mt-3`}>Voltar ao carrinho</button>
        </div>
      )}

      {open && (
        <div className="bubble w-72 rounded-2xl bg-white p-5 text-ink shadow-[0_20px_50px_-20px_rgba(10,13,36,0.6)] ring-1 ring-rule">
          <div className="flex items-center justify-between">
            <p className="text-sm font-semibold">Loja Demo</p>
            <button onClick={() => setStep(step === "checkout" ? "left" : "closed")} aria-label="Fechar" className="text-ink/50 hover:text-ink"><X size={18} /></button>
          </div>

          {(step === "product" || step === "cart") && (
            <>
              <div className="mt-4 grid aspect-[4/3] place-items-center rounded-lg bg-sky text-cobalt"><ShoppingBag size={48} strokeWidth={1.25} aria-hidden /></div>
              <p className="mt-3 font-semibold">Camiseta Cobalt</p>
              <p className="text-sm text-ink/60">{price(89)}</p>
              {step === "product" ? (
                <button onClick={() => setStep("cart")} className={`${btn} mt-4`}>Adicionar ao carrinho</button>
              ) : (
                <>
                  <p className="mt-3 flex items-center gap-2 text-sm text-cobalt"><Check size={16} aria-hidden />1 item no carrinho</p>
                  <button onClick={() => setStep("checkout")} className={`${btn} mt-3`}>Finalizar compra</button>
                </>
              )}
            </>
          )}

          {step === "checkout" && (
            <>
              <p className="mt-4 text-sm text-ink/60">Resumo do pedido</p>
              <p className="mt-1 flex justify-between font-semibold"><span>Camiseta Cobalt</span><span>{price(89)}</span></p>
              <button onClick={() => setStep(recovered ? "done" : "paid")} className={`${btn} mt-4`}>Pagar</button>
              <p className="mt-3 text-center text-xs text-ink/50">Ou feche a janela e veja o que acontece.</p>
            </>
          )}

          {(step === "paid" || step === "done") && (
            <>
              <p className="mt-4 flex items-center gap-2 font-semibold"><Check size={18} className="text-cobalt" aria-hidden />Pedido confirmado</p>
              <p className="mt-1 text-sm text-ink/60">{step === "done" ? `Você voltou pela mensagem e ganhou ${price(10)} de cashback.` : "Dessa vez não precisou de lembrete."}</p>
              <button onClick={() => { setRecovered(false); setStep("closed"); }} className={`${btn} mt-4`}>Fechar</button>
            </>
          )}
        </div>
      )}

      {step === "closed" && (
        <button onClick={() => setStep("product")} className="flex items-center gap-2 rounded-full bg-ink px-5 py-3 text-sm font-semibold text-white shadow-lg transition-colors hover:bg-cobalt">
          <ShoppingCart size={18} aria-hidden />Loja demo
        </button>
      )}
    </div>
  );
}
