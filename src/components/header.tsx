import { profile } from "@/content/data";

const links = [
  ["Experiência", "#experiencia"],
  ["Projetos", "#projetos"],
  ["Stack", "#stack"],
  ["Contato", "#contato"],
];

export function Header() {
  return (
    <header className="sticky top-0 z-40 border-b border-line bg-bg/80 backdrop-blur">
      <nav className="mx-auto flex h-14 max-w-5xl items-center justify-between px-5">
        <a href="#" className="font-mono text-sm text-white">
          higor<span className="text-accent">.dev</span>
        </a>
        <ul className="flex items-center gap-5 text-sm text-muted">
          {links.map(([label, href]) => (
            <li key={href} className="hidden sm:block">
              <a href={href} className="transition-colors hover:text-white">{label}</a>
            </li>
          ))}
          <li>
            <a href={profile.cv} target="_blank" rel="noreferrer"
              className="rounded-md border border-line px-3 py-1.5 text-white transition-colors hover:border-accent hover:text-accent">
              Currículo
            </a>
          </li>
        </ul>
      </nav>
    </header>
  );
}
