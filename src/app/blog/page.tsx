import type { Metadata } from "next";
import Link from "next/link";
import { Header } from "@/components/header";
import { Footer } from "@/components/footer";
import { formatDate, getPosts } from "@/lib/posts";

export const metadata: Metadata = {
  title: "Blog",
  description: "Problemas reais de engenharia e como resolvi.",
};

export default function Blog() {
  const posts = getPosts();
  return (
    <>
      <Header />
      <main className="wrap min-h-[70vh] py-20 md:py-28">
        <h1 className="display text-5xl md:text-7xl">Problemas reais, soluções explicadas</h1>
        <p className="mt-6 max-w-xl text-lg text-ink/70">Notas sobre o que enfrentei como engenheiro e como resolvi.</p>
        {posts.length === 0 ? (
          <p className="mt-16 text-ink/60">O primeiro artigo sai em breve.</p>
        ) : (
          <ul className="mt-16 divide-y divide-rule border-y border-rule">
            {posts.map((p) => (
              <li key={p.slug}>
                <Link href={`/blog/${p.slug}`} className="block py-8 transition-colors hover:text-cobalt">
                  <p className="text-sm text-ink/50">{formatDate(p.date)}</p>
                  <h2 className="mt-1 text-3xl font-bold tracking-tight">{p.title}</h2>
                  <p className="mt-2 max-w-2xl text-ink/70">{p.summary}</p>
                </Link>
              </li>
            ))}
          </ul>
        )}
      </main>
      <Footer />
    </>
  );
}
