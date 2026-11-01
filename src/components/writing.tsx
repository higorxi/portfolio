import Link from "next/link";
import { formatDate, getPosts } from "@/lib/posts";

export function Writing() {
  const posts = getPosts().slice(0, 3);
  if (!posts.length) return null;
  return (
    <section id="blog" className="wrap pb-24 md:pb-32">
      <div className="flex items-baseline justify-between gap-4">
        <h2 className="display text-4xl md:text-5xl">Artigos</h2>
        <Link href="/blog" className="font-medium text-cobalt underline underline-offset-4">Ver todos</Link>
      </div>
      <ul className="mt-8 divide-y divide-rule border-y border-rule">
        {posts.map((p) => (
          <li key={p.slug}>
            <Link href={`/blog/${p.slug}`} className="block py-6 transition-colors hover:text-cobalt">
              <h3 className="text-2xl font-bold tracking-tight">{p.title}</h3>
              <p className="mt-1 text-ink/70">{p.summary}</p>
              <p className="mt-2 text-sm text-ink/50">{formatDate(p.date)}</p>
            </Link>
          </li>
        ))}
      </ul>
    </section>
  );
}
