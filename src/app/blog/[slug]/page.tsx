import type { Metadata } from "next";
import Link from "next/link";
import { notFound } from "next/navigation";
import { PostBody } from "@/components/blog/post-body";
import { Header } from "@/components/header";
import { Footer } from "@/components/footer";
import { formatDate, getPost, getPosts } from "@/lib/posts";

export const generateStaticParams = () => getPosts().map((p) => ({ slug: p.slug }));

export function generateMetadata({ params }: { params: { slug: string } }): Metadata {
  const post = getPost(params.slug);
  return post ? { title: post.title, description: post.summary } : {};
}

export default function PostPage({ params }: { params: { slug: string } }) {
  const post = getPost(params.slug);
  if (!post) notFound();
  return (
    <>
      <Header />
      <main className="wrap py-16 md:py-24">
        <Link href="/blog" className="text-sm text-cobalt underline underline-offset-4">Todos os artigos</Link>
        <article className="mt-8 max-w-[68ch]">
          <p className="text-sm text-ink/50">{formatDate(post.date)}</p>
          <h1 className="display mt-2 text-4xl md:text-6xl">{post.title}</h1>
          <div className="prose prose-lg mt-10 max-w-none prose-headings:font-bold prose-headings:tracking-tight prose-a:text-cobalt prose-code:before:content-none prose-code:after:content-none prose-pre:bg-ink">
            <PostBody>{post.body}</PostBody>
          </div>
        </article>
      </main>
      <Footer />
    </>
  );
}
