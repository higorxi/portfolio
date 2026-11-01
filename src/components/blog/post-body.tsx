import Image from "next/image";
import type { ReactElement, ReactNode } from "react";
import Markdown from "react-markdown";
import rehypeHighlight from "rehype-highlight";
import "highlight.js/styles/github-dark.css";
import { CopyButton } from "./copy-button";

function textOf(node: ReactNode): string {
  if (typeof node === "string") return node;
  if (Array.isArray(node)) return node.map(textOf).join("");
  if (node && typeof node === "object" && "props" in node) return textOf((node as ReactElement<{ children?: ReactNode }>).props.children);
  return "";
}

// ```ts nome-do-arquivo.ts  →  rótulo no topo do bloco
function CodeBlock({ children }: { children?: ReactNode }) {
  const code = (Array.isArray(children) ? children[0] : children) as ReactElement<{ className?: string }>;
  const lang = /language-(\w+)/.exec(code?.props?.className ?? "")?.[1] ?? "";
  return (
    <div className="not-prose my-8 overflow-hidden rounded-lg bg-ink">
      <div className="flex items-center justify-between border-b border-white/10 px-4 py-2.5">
        <span className="font-mono text-xs text-white/60">{lang}</span>
        <CopyButton text={textOf(children)} />
      </div>
      <pre className="overflow-x-auto p-4 text-[13px] leading-relaxed [&_code]:!bg-transparent [&_code]:!p-0">{children}</pre>
    </div>
  );
}

// ![legenda](/assets/blog/arquivo.jpg)  →  figura 1280x720 com legenda
// Arquivos .mp4 viram vídeo mudo em loop, com o .jpg de mesmo nome como capa
function Figure({ src, alt }: { src?: string | Blob; alt?: string }) {
  if (typeof src !== "string") return null;
  const isVideo = src.endsWith(".mp4");
  return (
    <figure className="not-prose my-10">
      {isVideo ? (
        <video className="h-auto w-full rounded-lg border border-rule" autoPlay muted loop playsInline poster={src.replace(/\.mp4$/, ".jpg")} aria-label={alt}>
          <source src={src} type="video/mp4" />
        </video>
      ) : (
      <Image src={src} alt={alt ?? ""} width={1280} height={720} className="h-auto w-full rounded-lg border border-rule" />
      )}
      {alt && <figcaption className="mt-3 text-sm text-ink/60">{alt}</figcaption>}
    </figure>
  );
}

const Img = ({ src, alt }: { src?: string | Blob; alt?: string }) => <Figure src={src} alt={alt} />;

// figure dentro de <p> é HTML inválido: parágrafo só com imagem vira fragmento
const P = ({ children }: { children?: ReactNode }) => {
  const only = Array.isArray(children) ? (children.length === 1 ? children[0] : null) : children;
  return only && typeof only === "object" && "type" in only && only.type === Img ? <>{children}</> : <p>{children}</p>;
};

export function PostBody({ children }: { children: string }) {
  return (
    <Markdown rehypePlugins={[rehypeHighlight]} components={{ pre: CodeBlock, img: Img, p: P }}>
      {children}
    </Markdown>
  );
}
