import { stats } from "@/content/data";
import { FlowDemo } from "./flow-demo";
import { Scale } from "./scale";

export function Revi() {
  return (
    <section id="revi" className="wrap pb-24 pt-44 md:pb-32 md:pt-56">
      <h2 className="display text-5xl md:text-6xl">Na Revi desde 2025</h2>
      <p className="mt-4 text-ink/60">
        CRM e marketing conversacional para e-commerce, em <a href="https://www.userevi.com/" target="_blank" rel="noreferrer" className="underline underline-offset-4 hover:text-cobalt">userevi.com</a>.
      </p>

      <dl className="mt-12 grid grid-cols-2 gap-x-8 gap-y-10 border-t-2 border-cobalt pt-8 lg:grid-cols-5">
        {stats.map((s) => (
          <div key={s.label}>
            <dt className="display break-words text-4xl text-cobalt lg:text-[2.1rem] xl:text-4xl">{s.value}</dt>
            <dd className="mt-3 text-sm leading-snug text-ink/70">{s.label}</dd>
          </div>
        ))}
      </dl>

      <div className="mt-24"><FlowDemo /></div>
      <div className="mt-28"><Scale /></div>
    </section>
  );
}
