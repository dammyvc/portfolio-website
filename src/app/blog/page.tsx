import type { Metadata } from "next";
import Link from "next/link";
import Chip from "@/components/Chip";
import { formatDate, getAllPosts } from "@/lib/posts";

export const metadata: Metadata = { title: "Blog" };

export default async function BlogPage({ searchParams }: { searchParams: Promise<{ tag?: string }> }) {
  const { tag } = await searchParams;
  const all = getAllPosts();
  const tags = Array.from(new Set(all.flatMap((p) => p.tags))).sort();
  const posts = tag ? all.filter((p) => p.tags.includes(tag)) : all;
  const [latest, ...rest] = posts;

  return (
    <>
      <header className="flex flex-col gap-3 pt-4">
        <p className="font-mono text-base text-brand">// Blog</p>
        <h1 className="text-5xl font-bold leading-tight md:text-6xl">Notes from the work</h1>
        <p className="max-w-xl text-xl leading-relaxed text-muted">
          What I&apos;m building, breaking and learning, written down as I go.
        </p>
      </header>

      <div className="flex flex-wrap gap-2" aria-label="Filter by tag">
        <Link href="/blog"><Chip active={!tag}>All</Chip></Link>
        {tags.map((t) => (
          <Link key={t} href={`/blog?tag=${encodeURIComponent(t)}`}>
            <Chip active={tag === t}>{t}</Chip>
          </Link>
        ))}
      </div>

      {!latest && <p className="text-lg text-muted">No posts yet. Add an .mdx file to content/posts.</p>}

      {latest && (
        <Link href={`/blog/${latest.slug}`} className="flex flex-col gap-4 rounded-[2rem] bg-navy p-8 text-white md:p-12">
          <p className="font-mono text-sm text-sun">
            Latest · {formatDate(latest.date)} · {latest.minutes} min read
          </p>
          <h2 className="max-w-3xl text-4xl font-bold leading-tight md:text-5xl">{latest.title}</h2>
          <p className="max-w-2xl text-lg leading-relaxed text-[#C9D4FF]">{latest.summary}</p>
          <span className="font-bold text-sun">Read post ↗</span>
        </Link>
      )}

      {rest.map((p) => (
        <Link key={p.slug} href={`/blog/${p.slug}`} className="grid gap-6 rounded-3xl border border-line bg-white p-7 md:grid-cols-[1fr_2fr]">
          <p className="font-mono text-sm text-muted">
            {formatDate(p.date)} · {p.minutes} min read
          </p>
          <div className="flex flex-col gap-3">
            <h3 className="text-2xl font-bold">{p.title}</h3>
            <p className="leading-relaxed text-muted">{p.summary}</p>
            <div className="flex flex-wrap gap-2">
              {p.tags.map((t) => (
                <Chip key={t}>{t}</Chip>
              ))}
            </div>
          </div>
        </Link>
      ))}
    </>
  );
}
