import Link from "next/link";
import { site } from "@/lib/site";

const tracks = [
  { n: "Database Administration", d: "Tuning, indexing, backups and migrations, with before and after numbers.", cta: "See DBA projects" },
  { n: "Cloud Engineering", d: "Netowrking, Terraform, CI/CD and IAM, resources deployed and maintained.", cta: "See Cloud projects" },
  { n: "Data Engineering", d: "Pipelines that ingest, transform and serve data reliably, from API to dashboard.", cta: "See pipelines" },
  { n: "AI Engineering", d: "Retrieval, vector search and LLM-powered tools, built and measured.", cta: "See AI projects" },
];

export default function Home() {
  return (
    <>
      <section className="flex flex-col gap-12 rounded-[2rem] bg-navy p-8 md:p-16">
        <div className="grid items-center gap-12 md:grid-cols-[1.3fr_1fr]">
          <div className="flex flex-col gap-6">
            <p className="font-mono text-base text-sun">// Hi, I&apos;m {site.name}</p>
            <h1 className="text-5xl font-bold leading-[1.05] text-white md:text-6xl">
              I build, tune and ship{" "}
              <span className="underline decoration-sun decoration-8 underline-offset-8">data systems.</span>
            </h1>
            <p className="max-w-xl text-xl leading-relaxed text-[#C9D4FF]">
              DBA, cloud engineering, data engineering and AI engineering. I document what I build and what I&apos;m learning along the way.
            </p>
            <div className="flex flex-wrap gap-3">
              <Link href="/projects" className="rounded-full bg-sun px-7 py-3.5 font-bold text-on-sun">
                View projects ↗
              </Link>
              <Link href="/blog" className="rounded-full border border-[#8FA2E8] px-7 py-3.5 font-medium text-white">
                Read the blog
              </Link>
            </div>
          </div>
          <div className="rounded-3xl border border-[#2B3F8F] bg-[#091445] p-7 font-mono text-[15px] leading-[1.7] text-[#DCE4FF]" aria-hidden="true">
            <div className="text-[#9FB0E0]">-- currently learning</div>
            <div><span className="text-sun">SELECT</span> skill, status</div>
            <div><span className="text-sun">FROM</span> learning</div>
            <div>
              <span className="text-sun">WHERE</span> track <span className="text-sun">IN</span> (<span className="text-[#8FB0FF]">&apos;dba&apos;</span>, <span className="text-[#8FB0FF]">&apos;cloud&apos;</span>,  <span className="text-[#8FB0FF]">&apos;data&apos;</span>, <span className="text-[#8FB0FF]">&apos;ai&apos;</span>);
            </div>
            <div className="mt-4 text-[#9FB0E0]">4 rows · in progress</div>
          </div>
        </div>
        <dl className="grid gap-6 border-t border-[#2B3F8F] pt-8 sm:grid-cols-3">
          {[["0", "projects built"], ["1", "post written"], ["6", "certifications"]].map(([v, l]) => (
            <div key={l}>
              <dd className="text-4xl font-bold text-white">{v}</dd>
              <dt className="font-mono text-sm text-[#AEBCEF]">{l}</dt>
            </div>
          ))}
        </dl>
      </section>

      <section className="flex flex-col gap-8">
        <div className="flex flex-col gap-3">
          <p className="font-mono text-base text-brand">// What I work on</p>
          <h2 className="text-4xl font-bold leading-tight md:text-5xl">Four tracks, one stack.</h2>
        </div>
        <div className="grid gap-6 md:grid-cols-4">
          {tracks.map((t) => (
            <div key={t.n} className="flex flex-col gap-4 rounded-3xl border border-line bg-surface p-8">
              <h3 className="text-2xl font-bold">{t.n}</h3>
              <p className="leading-relaxed text-muted">{t.d}</p>
              <Link href="/projects" className="font-bold text-brand">
                {t.cta} ↗
              </Link>
            </div>
          ))}
        </div>
      </section>

      <section className="flex flex-col items-center gap-5 rounded-[2rem] border border-line bg-surface px-8 py-16 text-center">
        <p className="font-mono text-base text-muted">Got a project or a question?</p>
        <h2 className="text-5xl font-bold md:text-7xl">
          <span className="underline decoration-sun decoration-[10px] underline-offset-8">Let&apos;s talk</span>
        </h2>
        <div className="flex flex-wrap justify-center gap-3">
          <a href={`mailto:${site.email}`} className="rounded-full bg-action px-7 py-3.5 font-bold text-white">
            {site.email}
          </a>
          <a href={site.github} className="rounded-full border border-ink px-7 py-3.5 font-medium">GitHub ↗</a>
          <a href={site.linkedin} className="rounded-full border border-ink px-7 py-3.5 font-medium">LinkedIn ↗</a>
        </div>
      </section>
    </>
  );
}
