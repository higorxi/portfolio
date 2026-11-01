import { Bell, CheckCircle2, Cog, MessageCircle, ShoppingCart, Zap } from "lucide-react";

// Cadeia ilustrativa de eventos (carrinho abandonado) rodando em segundo plano. Nenhum dado real.
const nodes = [
  { Icon: ShoppingCart, label: "Carrinho criado", x: 8, y: 30 },
  { Icon: Zap, label: "Evento recebido", x: 24, y: 80 },
  { Icon: Cog, label: "Processando na fila", x: 40, y: 30 },
  { Icon: Bell, label: "Serviço notificado", x: 56, y: 80 },
  { Icon: MessageCircle, label: "Mensagem enviada", x: 72, y: 30 },
  { Icon: CheckCircle2, label: "Compra recuperada", x: 88, y: 80 },
];

export function EventChain() {
  return (
    <div aria-hidden className="pointer-events-none absolute inset-x-0 top-8 -z-10 hidden md:block">
      <div className="wrap relative h-[110px]">
        <svg className="absolute inset-0 h-full w-full" fill="none">
          {nodes.slice(1).map((n, i) => (
            <line key={i} x1={`${nodes[i].x}%`} y1={nodes[i].y} x2={`${n.x}%`} y2={n.y} stroke="rgba(255,255,255,0.3)" strokeDasharray="4 6" />
          ))}
        </svg>
        {nodes.map(({ Icon, label, x, y }, i) => (
          <div key={label} className="chain-node absolute flex items-center gap-2 whitespace-nowrap rounded-xl bg-white/10 px-3 py-2 text-xs font-medium text-white shadow-[inset_0_1px_0_rgba(255,255,255,0.4)] ring-1 ring-white/25 backdrop-blur-md" style={{ left: `${x}%`, top: y, animationDelay: `${i * 2}s` }}>
            <Icon size={14} />{label}
          </div>
        ))}
        <span className="chain-dot absolute size-3 -translate-x-1/2 -translate-y-1/2 rounded-full bg-signal shadow-[0_0_16px_4px_rgba(255,107,44,0.7)]" />
      </div>
    </div>
  );
}
