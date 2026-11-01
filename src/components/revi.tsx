import { Code2, Compass, TrendingUp } from "lucide-react";
import { FlowDemo } from "./flow-demo";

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
    text: "Entrei como a 10ª contratação e a Revi está chegando a 65 pessoas. Passei pela captação e aprendi a tomar decisões que aguentam o volume de amanhã, com grandes marcas e muitos dados.",
  },
];

export function Revi() {
  return (
    <section id="revi" className="wrap pb-24 pt-44 md:pb-32 md:pt-56">
      <h2 className="display text-5xl md:text-6xl">Na Revi desde 2025</h2>
      <p className="mt-4 text-ink/60">
        CRM e marketing conversacional para e-commerce, em <a href="https://www.userevi.com/" target="_blank" rel="noreferrer" className="underline underline-offset-4 hover:text-cobalt">userevi.com</a>.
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

      <div className="mt-24"><FlowDemo /></div>
    </section>
  );
}
