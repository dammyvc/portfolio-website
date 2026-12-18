import type { Metadata } from "next";
import Link from "next/link";
import { notFound } from "next/navigation";
import { MDXRemote } from "next-mdx-remote/rsc";
import rehypePrettyCode from "rehype-pretty-code";
import Chip from "@/components/Chip";
import Comments from "@/components/Comments";
import ShareButtons from "@/components/ShareButtons";
import { formatDate, getAllPosts, getPost } from "@/lib/posts";
import { site } from "@/lib/site";

type Props = { params: Promise<{ slug: string }> };

export function generateStaticParams() {
  return getAllPosts().map((p) => ({ slug: p.slug }));
}

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const { slug } = await params;
  const post = getPost(slug);
  if (!post) return {};
  return {
    title: post.title,
    description: post.summary,
    openGraph: { title: post.title, description: post.summary, type: "article", publishedTime: post.date },
  };
}

export default async function PostPage({ params }: Props) {
  const { slug } = await params;
  const post = getPost(slug);
  if (!post) notFound();

  return (
    <article className="mx-auto flex w-full max-w-[720px] flex-col gap-6">
      <Link href="/blog" className="font-bold text-brand">
        ← Back to blog
      </Link>
      <div className="flex flex-wrap gap-2">
        {post.tags.map((t) => (
          <Chip key={t}>{t}</Chip>
        ))}
      </div>
      <h1 className="text-4xl font-bold leading-[1.08] md:text-6xl">{post.title}</h1>
      <p className="font-mono text-sm text-muted">
        {formatDate(post.date)} · {post.minutes} min read · {site.name}
      </p>

      <div className="prose prose-lg dark:prose-invert max-w-none prose-headings:font-bold prose-a:text-brand">
        <MDXRemote
          source={post.content}
          options={{ mdxOptions: { rehypePlugins: [[rehypePrettyCode, { theme: "github-dark", keepBackground: false }]] } }}
        />
      </div>

      <ShareButtons url={`${site.url}/blog/${post.slug}`} title={post.title} />
      <Comments />
    </article>
  );
}
