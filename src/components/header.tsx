import { profile } from "@/content/data";

const links = [
  ["Sobre", "/#revi"],
  ["Trajetória", "/#trajetoria"],
  ["Projetos", "/#projetos"],
  ["Blog", "/blog"],
  ["Contato", "/#contato"],
];

export function Header() {
  return (
    <header className="sticky top-0 z-40 border-b border-white/10 bg-cobalt/75 text-white backdrop-blur-lg">
      <nav className="wrap flex h-14 items-center justify-between" aria-label="Principal">
        <a href="/" className="flex items-center gap-2.5 font-bold tracking-tight">
          <span aria-hidden className="grid size-7 place-items-center rounded-lg bg-white text-xs font-extrabold text-cobalt">HG</span>
          {profile.name}
        </a>
        <ul className="flex items-center gap-6 text-sm">
          {links.map(([label, href]) => (
            <li key={href} className="hidden sm:block">
              <a href={href} className="opacity-80 underline-offset-8 transition-opacity hover:underline hover:opacity-100">{label}</a>
            </li>
          ))}
          <li>
            <a href={profile.cv} target="_blank" rel="noreferrer" className="rounded-full bg-white px-4 py-1.5 font-medium text-ink transition-colors hover:bg-signal">
              Currículo
            </a>
          </li>
        </ul>
      </nav>
    </header>
  );
}
