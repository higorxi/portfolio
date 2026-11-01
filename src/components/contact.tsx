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

  const field = "mt-2 w-full rounded-md border border-line bg-surface px-3 py-2.5 text-sm text-white outline-none transition-colors focus:border-accent";

  return (
    <section id="contato" className="section">
      <div className="grid gap-12 md:grid-cols-2">
        <div>
          <p className="eyebrow">Contato</p>
          <h2 className="h2">Vamos construir algo juntos?</h2>
          <p className="mt-4 text-muted">Aberto a conversas sobre posições sênior, projetos desafiadores e boas ideias.</p>
          <a href={`mailto:${profile.email}`} className="mt-6 inline-block font-mono text-sm text-accent hover:underline">{profile.email}</a>
        </div>
        <form onSubmit={onSubmit} className="space-y-4">
          <label className="block text-sm text-muted">Nome
            <input name="name" required maxLength={100} autoComplete="name" className={field} />
          </label>
          <label className="block text-sm text-muted">E-mail
            <input name="email" type="email" required maxLength={150} autoComplete="email" className={field} />
          </label>
          <label className="block text-sm text-muted">Mensagem
            <textarea name="message" required rows={5} maxLength={2000} className={field} />
          </label>
          <button disabled={status === "sending"} className="rounded-md bg-accent px-5 py-2.5 text-sm font-medium text-bg transition-opacity hover:opacity-90 disabled:opacity-50">
            {status === "sending" ? "Enviando…" : "Enviar mensagem"}
          </button>
          <p role="status" className="text-sm">
            {status === "ok" && <span className="text-accent">Mensagem enviada. Obrigado!</span>}
            {status === "error" && <span className="text-red-400">Não consegui enviar. Tente pelo e-mail acima.</span>}
          </p>
        </form>
      </div>
    </section>
  );
}
