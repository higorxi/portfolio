import { Bell, Cog, Layers, Send, Smartphone, Store, type LucideIcon } from "lucide-react";

// Malha ilustrativa de serviços trocando eventos (carrinho abandonado). Nenhum dado real.
const W = 150;
const H = 52;
type N = { id: string; name: string; sub: string; Icon: LucideIcon; x: number; y: number; ping?: number };

const nodes: N[] = [
{ id: "a", name: "Loja", sub: "carrinho criado", Icon: Store, x: 1250, y: 90, ping: 0 },
  { id: "b", name: "Gateway", sub: "evento recebido", Icon: Bell, x: 950, y: 60, ping: 1.44 },
  { id: "c", name: "Fila", sub: "aguardando", Icon: Layers, x: 1250, y: 250, ping: 3.44 },
  { id: "d", name: "Processador", sub: "processando", Icon: Cog, x: 1330, y: 490, ping: 5.44 },
  { id: "f", name: "Mensageria", sub: "mensagem pronta", Icon: Send, x: 980, y: 590, ping: 7.44 },
  { id: "g", name: "Cliente", sub: "mensagem recebida", Icon: Smartphone, x: 1330, y: 760, ping: 9.44 },
];
const byId = Object.fromEntries(nodes.map((n) => [n.id, n]));

// Liga a porta lateral mais próxima do destino com uma curva suave.
function link(from: string, to: string) {
  const a = byId[from], b = byId[to];
  if (Math.abs(a.x - b.x) < 120) {
    // quase na mesma coluna: sai e volta pela porta direita, curvando para fora
    const xa = a.x + W, xb = b.x + W, out = 90;
    return `M${xa} ${a.y + H / 2} C${xa + out} ${a.y + H / 2} ${xb + out} ${b.y + H / 2} ${xb} ${b.y + H / 2}`;
  }
  const right = b.x + W / 2 > a.x + W / 2;
  const x1 = right ? a.x + W : a.x, y1 = a.y + H / 2;
  const x2 = right ? b.x : b.x + W, y2 = b.y + H / 2;
  const dx = (x2 - x1) / 2;
  return `M${x1} ${y1} C${x1 + dx} ${y1} ${x2 - dx} ${y2} ${x2} ${y2}`;
}

const journey = [["a", "b"], ["b", "c"], ["c", "d"], ["d", "f"], ["f", "g"]];
const extra = [["a", "c"], ["b", "d"], ["c", "f"], ["d", "g"]];

export function NodeMesh() {
  return (
    <svg aria-hidden viewBox="0 0 1500 900" preserveAspectRatio="xMaxYMid slice" className="pointer-events-none absolute inset-0 -z-10 hidden h-full w-full md:block">
      <g fill="none" stroke="rgba(255,255,255,0.28)" strokeDasharray="3 7" strokeLinecap="round">
        {[...journey, ...extra].map(([f, t]) => <path key={f + t} d={link(f, t)} />)}
      </g>

      {extra.map(([f, t], i) => (
        <circle key={f + t} r={3} fill="#fff" className="mesh-peer" style={{ offsetPath: `path("${link(f, t)}")`, animationDelay: `${-i * 1.7}s`, animationDuration: `${5 + i}s` }} />
      ))}
      {journey.map(([f, t], i) => (
        <circle key={f + t} r={6} fill="#FF6B2C" className="mesh-packet" style={{ offsetPath: `path("${link(f, t)}")`, animationDelay: `${i * 2}s`, filter: "drop-shadow(0 0 8px #FF6B2C)" }} />
      ))}

      {nodes.map(({ id, name, sub, Icon, x, y, ping }) => (
        <g key={id} className="mesh-node" style={ping === undefined ? { animation: "none" } : { animationDelay: `${ping}s` }}>
          <rect x={x} y={y} width={W} height={H} rx={14} className="mesh-card" fill="rgba(255,255,255,0.12)" stroke="rgba(255,255,255,0.35)" style={ping === undefined ? { animation: "none" } : { animationDelay: `${ping}s` }} />
          <rect x={x + 10} y={y + 10} width={32} height={32} rx={8} fill="rgba(255,255,255,0.92)" />
          <Icon x={x + 18} y={y + 18} size={16} strokeWidth={1.75} color="#2536F0" />
          <text x={x + 52} y={y + 24} fill="#fff" fontSize={13} fontWeight={700}>{name}</text>
          <text x={x + 52} y={y + 40} fill="rgba(255,255,255,0.8)" fontSize={10.5}>{sub}</text>
          {/* portas: pontos de entrada e saída dos eventos */}
          <circle cx={x} cy={y + H / 2} r={4.5} fill="#2536F0" stroke="#fff" strokeWidth={1.5} />
          <circle cx={x + W} cy={y + H / 2} r={4.5} fill="#2536F0" stroke="#fff" strokeWidth={1.5} />
        </g>
      ))}
    </svg>
  );
}
