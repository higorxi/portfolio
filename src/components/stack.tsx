import { stack } from "@/content/data";

export function Stack() {
  return (
    <section id="stack" className="section">
      <p className="eyebrow">Stack</p>
      <h2 className="h2">Ferramentas do dia a dia</h2>
      <div className="mt-12 grid gap-6 sm:grid-cols-2">
        {stack.map((g) => (
          <div key={g.group} className="rounded-xl border border-line bg-surface p-6">
            <h3 className="font-mono text-xs uppercase tracking-widest text-muted">{g.group}</h3>
            <div className="mt-4 flex flex-wrap gap-2">
              {g.items.map((i) => <span key={i} className="rounded-md bg-line/60 px-3 py-1.5 text-sm text-white">{i}</span>)}
            </div>
          </div>
        ))}
      </div>
    </section>
  );
}
