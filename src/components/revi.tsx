import { Activity, BookOpenText, Code2, Compass, Container, Database, Radio, ShieldCheck, TrendingUp } from "lucide-react";
import { tools } from "@/content/data";

const toolIcons = { docs: BookOpenText, observability: Activity, data: Database, pubsub: Radio, containers: Container, safe: ShieldCheck } as const;

const how = [
  {
    Icon: Code2,
    title: "Engenharia",
    text: "Back-end orientado a eventos: integrações por webhook e polling, filas, processamento idempotente e modelagem em PostgreSQL. Entrego com Docker, CI/CD e AWS, com observabilidade e alertas.",
  },
  {
    Icon: Compass,
    title: "Produto",
    text: "Sou responsável pelos produtos de catálogo e cashback. Transformo a dor do cliente em escopo junto com Produto, decido o que entra, entrego e acompanho o resultado depois do deploy.",
  },
  {
    Icon: TrendingUp,
    title: "Escala",
    text: "Entrei como a 10ª contratação e hoje a Revi tem mais de 60 pessoas. Participo de decisões de produto, respondo por escalabilidade e ajustes na ferramenta e vivo o dia a dia real de uma startup, com captação, grandes marcas e muitos dados.",
  },
];

export function Revi() {
  return (
    <section id="revi" className="wrap pb-24 pt-44 md:pb-32 md:pt-56">
      <h2 className="display text-5xl md:text-6xl">Meu trabalho hoje</h2>
      <p className="mt-4 text-ink/60">
        Na Revi desde 2025: CRM e marketing conversacional para e-commerce, em <a href="https://www.userevi.com/" target="_blank" rel="noreferrer" className="underline underline-offset-4 hover:text-cobalt">userevi.com</a>.
      </p>

      <ul className="mt-12 grid gap-10 border-t-2 border-cobalt pt-8 md:grid-cols-3 md:gap-12">
        {how.map(({ Icon, title, text }) => (
          <li key={title}>
            <span className="grid size-12 place-items-center rounded-full bg-sky text-cobalt"><Icon size={24} strokeWidth={1.75} /></span>
            <h3 className="mt-5 text-2xl font-bold tracking-tight">{title}</h3>
            <p className="mt-2 max-w-[44ch] leading-relaxed text-ink/75">{text}</p>
          </li>
        ))}
      </ul>

      <h3 className="display mt-28 text-4xl md:text-5xl">Ferramentas e cuidados do dia a dia</h3>
      <ul className="mt-10 divide-y divide-rule border-y border-rule">
        {tools.map((t) => {
          const Icon = toolIcons[t.icon as keyof typeof toolIcons];
          return (
            <li key={t.name} className="grid items-start gap-3 py-6 md:grid-cols-[minmax(0,4fr)_minmax(0,8fr)] md:gap-10">
              <p className="flex items-center gap-3 text-xl font-bold tracking-tight md:text-2xl">
                <span className="grid size-10 shrink-0 place-items-center rounded-full bg-sky text-cobalt"><Icon size={20} strokeWidth={1.75} /></span>
                {t.name}
              </p>
              <p className="max-w-[62ch] leading-relaxed text-ink/75">{t.text}</p>
            </li>
          );
        })}
      </ul>
    </section>
  );
}
