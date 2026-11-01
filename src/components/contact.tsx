"use client";
import { useState } from "react";
import { profile } from "@/content/data";

type Status = "idle" | "sending" | "ok" | "error";

export function Contact() {
  const [status, setStatus] = useState<Status>("idle");

  async function onSubmit(e: React.FormEvent<HTMLFormElement>) {
    e.preventDefault();
    const form = e.currentTarget;
    setStatus("sending");
    try {
      const res = await fetch("/api/contact", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(Object.fromEntries(new FormData(form))),
      });
      if (!res.ok) throw new Error();
      form.reset();
      setStatus("ok");
    } catch {
      setStatus("error");
    }
  }

  const field = "mt-2 w-full border-b border-white/50 bg-transparent py-2.5 text-white outline-none transition-colors placeholder:text-white/40 focus:border-signal";

  return (
    <section id="contato" className="bg-cobalt py-24 text-white md:py-32">
      <div className="wrap grid gap-14 md:grid-cols-2 md:gap-20">
        <div>
          <h2 className="display text-5xl md:text-7xl">Vamos trocar uma ideia?</h2>
          <p className="mt-6 max-w-md text-lg text-white/85">
            Para projetos freelance ou um papo sobre programação, carreira e produto. Escreva por aqui ou me encontre no{" "}
            <a href={profile.linkedin} target="_blank" rel="noreferrer" className="underline decoration-signal decoration-2 underline-offset-4">LinkedIn</a> e no{" "}
            <a href={profile.github} target="_blank" rel="noreferrer" className="underline decoration-signal decoration-2 underline-offset-4">GitHub</a>.
          </p>
          <a href={`mailto:${profile.email}`} className="mt-8 block break-all text-xl font-semibold underline decoration-signal decoration-2 underline-offset-4">{profile.email}</a>
          <p className="mt-4 flex flex-wrap gap-3">
            {[["Currículo (PT)", profile.cv], ["Resume (EN)", profile.cvEn]].map(([label, href]) => (
              <a key={href} href={href} target="_blank" rel="noreferrer" className="rounded-full border border-white/50 px-5 py-2.5 text-sm font-semibold transition-colors hover:bg-white/10">{label}</a>
            ))}
          </p>
        </div>
        <form onSubmit={onSubmit} className="space-y-7">
          <label className="block text-sm text-white/80">Seu nome
            <input name="name" required maxLength={100} autoComplete="name" className={field} />
          </label>
          <label className="block text-sm text-white/80">Seu e-mail
            <input name="email" type="email" required maxLength={150} autoComplete="email" className={field} />
          </label>
          <label className="block text-sm text-white/80">Mensagem
            <textarea name="message" required rows={4} maxLength={2000} className={field} />
          </label>
          <button disabled={status === "sending"} className="rounded-full bg-white px-7 py-3 font-semibold text-ink transition-colors hover:bg-signal disabled:opacity-60">
            {status === "sending" ? "Enviando…" : "Enviar mensagem"}
          </button>
          <p role="status" className="min-h-6 text-sm">
            {status === "ok" && "Mensagem enviada. Respondo em breve."}
            {status === "error" && "Não consegui enviar. Escreva direto para o e-mail ao lado."}
          </p>
        </form>
      </div>
    </section>
  );
}
