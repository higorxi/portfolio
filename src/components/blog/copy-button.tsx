"use client";
import { Check, Copy } from "lucide-react";
import { useState } from "react";

export function CopyButton({ text }: { text: string }) {
  const [done, setDone] = useState(false);
  return (
    <button
      type="button"
      onClick={async () => {
        await navigator.clipboard.writeText(text);
        setDone(true);
        setTimeout(() => setDone(false), 1500);
      }}
      className="flex items-center gap-1.5 text-xs text-white/70 transition-colors hover:text-white"
    >
      {done ? <Check size={14} /> : <Copy size={14} />}
      {done ? "Copiado" : "Copiar"}
    </button>
  );
}
