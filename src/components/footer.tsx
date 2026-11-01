import { profile } from "@/content/data";

export function Footer() {
  return (
    <footer className="bg-ink text-paper/60">
      <div className="wrap flex flex-wrap justify-between gap-3 py-8 text-sm">
        <p>© {new Date().getFullYear()} {profile.name}, {profile.location}</p>
        <p>Feito com Next.js e Tailwind</p>
      </div>
    </footer>
  );
}
