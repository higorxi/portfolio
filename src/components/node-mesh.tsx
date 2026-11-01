import { Bell, Clock, Cog, Coins, Database, Gift, GitMerge, Layers, Package, Radio, Receipt, RefreshCw, Search, Send, Smartphone, Store, Wallet, type LucideIcon } from "lucide-react";

// Malha ilustrativa de serviços trocando eventos, em segundo plano. Nenhum dado real.
const W = 132;
const H = 44;
type Step = [name: string, sub: string, Icon: LucideIcon, x: number, y: number];
type Flow = { id: string; color: string; offset: number; steps: Step[] };

const flows: Flow[] = [
  { id: "a", color: "#FF6B2C", offset: 0, steps: [
    ["Loja", "carrinho criado", Store, 70, 90], ["Gateway", "evento recebido", Bell, 330, 190], ["Fila", "aguardando", Layers, 90, 320],
    ["Processador", "processando", Cog, 350, 430], ["Mensageria", "mensagem pronta", Send, 110, 560], ["Cliente", "mensagem recebida", Smartphone, 380, 680],
  ] },
  { id: "b", color: "#FFFFFF", offset: 3, steps: [
    ["Pedido", "pago", Receipt, 2200, 80], ["Carteira", "saldo atualizado", Wallet, 1960, 190], ["Crédito", "aplicado", Coins, 2210, 330],
    ["Aviso", "enviado", Bell, 1970, 450], ["Resgate", "registrado", Gift, 2220, 590],
  ] },
  { id: "c", color: "#E1E7FF", offset: 6, steps: [
    ["Catálogo", "produtos", Package, 620, 740], ["Sync", "atualizando", RefreshCw, 880, 810], ["Cache", "aquecido", Database, 1150, 740],
    ["Vitrine", "publicada", Store, 1420, 810], ["Busca", "indexada", Search, 1690, 740],
  ] },
  { id: "d", color: "#FF6B2C", offset: 9, steps: [
    ["Agendador", "janela aberta", Clock, 1780, 620], ["Polling", "consultando", Radio, 2010, 720], ["Conciliação", "sem divergência", GitMerge, 2230, 790],
  ] },
];

type P = { x: number; y: number };
const nodeBox = (s: Step) => ({ x: s[3], y: s[4] });
const byKey: Record<string, Step> = {};
flows.forEach((f) => f.steps.forEach((s, i) => { byKey[f.id + i] = s; }));

// Liga a porta lateral mais próxima do destino com uma curva suave.
function link(a: P, b: P) {
  const right = b.x + W / 2 > a.x + W / 2;
  const x1 = right ? a.x + W : a.x, y1 = a.y + H / 2;
  const x2 = right ? b.x : b.x + W, y2 = b.y + H / 2;
  const dx = (x2 - x1) / 2;
  return `M${x1} ${y1} C${x1 + dx} ${y1} ${x2 - dx} ${y2} ${x2} ${y2}`;
}

// Ligações entre fluxos: é o que faz parecer malha, e não só quatro filas.
const cross = [["a1", "c0"], ["a3", "c1"], ["a5", "c0"], ["b2", "d0"], ["b3", "d1"], ["c4", "d0"], ["c3", "d1"]];

export function NodeMesh() {
  const chain = flows.flatMap((f) => f.steps.slice(1).map((s, i) => ({ f, d: link(nodeBox(f.steps[i]), nodeBox(s)), i })));
  return (
    <svg aria-hidden width={2400} height={900} viewBox="0 0 2400 900" className="pointer-events-none absolute left-1/2 top-0 hidden max-w-none -translate-x-1/2 md:block">
      <g fill="none" stroke="rgba(255,255,255,0.16)" strokeDasharray="3 7" strokeLinecap="round">
        {chain.map(({ f, d, i }) => <path key={f.id + i} d={d} />)}
        {cross.map(([x, y]) => <path key={x + y} d={link(nodeBox(byKey[x]), nodeBox(byKey[y]))} />)}
      </g>

      {cross.map(([x, y], i) => (
        <circle key={x + y} r={2.5} fill="#fff" className="mesh-peer" style={{ offsetPath: `path("${link(nodeBox(byKey[x]), nodeBox(byKey[y]))}")`, animationDelay: `${-i * 1.3}s`, animationDuration: `${7 + i}s` }} />
      ))}
      {chain.map(({ f, d, i }) => (
        <circle key={f.id + i} r={4.5} fill={f.color} className="mesh-packet" style={{ offsetPath: `path("${d}")`, animationDelay: `${f.offset + i * 2}s`, filter: `drop-shadow(0 0 6px ${f.color})` }} />
      ))}

      {flows.map((f) => f.steps.map(([name, sub, Icon, x, y], i) => {
        const delay = f.offset + (i === 0 ? 0 : (i - 1) * 2 + 1.44);
        return (
          <g key={f.id + i} className="mesh-node" style={{ animationDelay: `${delay}s` }}>
            <rect x={x} y={y} width={W} height={H} rx={12} className="mesh-card" fill="rgba(255,255,255,0.12)" stroke="rgba(255,255,255,0.35)" style={{ animationDelay: `${delay}s` }} />
            <rect x={x + 8} y={y + 8} width={28} height={28} rx={8} fill="rgba(255,255,255,0.92)" />
            <Icon x={x + 14} y={y + 14} size={16} strokeWidth={1.75} color="#2536F0" />
            <text x={x + 44} y={y + 20} fill="#fff" fontSize={12} fontWeight={700}>{name}</text>
            <text x={x + 44} y={y + 34} fill="rgba(255,255,255,0.8)" fontSize={9.5}>{sub}</text>
            <circle cx={x} cy={y + H / 2} r={3.5} fill="#2536F0" stroke="#fff" strokeWidth={1.2} />
            <circle cx={x + W} cy={y + H / 2} r={3.5} fill="#2536F0" stroke="#fff" strokeWidth={1.2} />
          </g>
        );
      }))}
    </svg>
  );
}
