import type { Metadata } from "next";
import Chip from "@/components/Chip";
import { site } from "@/lib/site";
import Image from "next/image";
import BadgeGrid from "@/components/BadgeGrid";


export const metadata: Metadata = { title: "About" };

const skills = [
  ["DBA", ["Indexing", "Backups", "Migrations"]],
  ["Data engineering", ["SQL", "Python", "Airflow", "dbt"]],
  ["AI engineering", ["pgvector", "RAG", "LLM APIs", "Evals"]],
] as const;

export default function AboutPage() {
  return (
    <>
      <header className="flex flex-col gap-3 pt-4">
        <p className="font-mono text-base text-brand">// About</p>
        <h1 className="text-5xl font-bold leading-tight md:text-6xl">Hi, I&apos;m {site.name}</h1>
      </header>

      <div className="grid items-start gap-12 md:grid-cols-2">
        <div className="flex flex-col gap-5 text-lg leading-relaxed text-muted">
          <p>I'm a technology graduate with a background that started in business and management (BSc, University of Bradford) before moving into IT with an MSc in Information Technology with Cyber Security at Robert Gordon University. A web development internship and an IT internship, where I managed SQL databases, built a MongoDB database for server build requests and helped design SQL and Oracle architectures, showed me that the part of technology I enjoy most is the data layer and the cloud platforms it runs on.</p>
          <p>Today I work as a Cloud and IT Infrastructure Graduate, where I've built automated monitoring and compliance alerting across a large SQL Server estate, tuned slow queries from hundreds of thousands of logical reads down to a handful, and helped retire unused resources to cut cost. I also support Azure SQL, Power BI and Databricks, and I hold the Azure Administrator Associate certification plus Databricks Academy accreditations. I'm building on that DBA foundation to move into data engineering and cloud engineering, with AI engineering on my radar, and I'm learning Linux and writing up what I learn here.</p>
          <div className="flex flex-wrap gap-3">
            <a href="/Oluwadamilola Vera-Cruz_CV v2.pdf" target="_blank" className="rounded-full bg-action px-6 py-3 font-medium text-white">Download resume</a>
            <a href={site.github} target="_blank"  className="rounded-full border border-ink px-6 py-3 font-medium text-ink">GitHub ↗</a>
            <a href={site.linkedin} target="_blank" className="rounded-full border border-ink px-6 py-3 font-medium text-ink">LinkedIn ↗</a>
          </div>
        </div>
        
        {/* Put your photo at public/portrait.jpg and swap this block for an <Image /> */}
        <div className="flex aspect-[4/5] w-full items-center justify-center rounded-t-[200px] rounded-b-[2rem]">  
          <Image
            src = "/DVC_Portrait.jpg"
            width={"768"}
            alt={`Portrait of ${site.name}`}
            sizes="(max-width: 768px) 100vw, 50vw"
            height = {"768"}
            
          />
        </div>
      </div>

      <section className="flex flex-col gap-6">
        <h2 className="text-4xl font-bold">Skills</h2>
        <div className="grid gap-6 md:grid-cols-3">
          {skills.map(([name, items]) => (
            <div key={name}  className="flex flex-col gap-4 rounded-3xl border border-line bg-surface p-7">
              <h3 className="text-2xl font-bold">{name}</h3>
              <div className="flex flex-wrap gap-2">
                {items.map((s) => (
                  <Chip key={s}>{s}</Chip>
                ))}
              </div>
            </div>
          ))}
        </div>
      </section>

            <section className="flex flex-col gap-6">
        <h2 className="text-4xl font-bold">Accreditations</h2>
        <BadgeGrid />
      </section>

      <section className="flex flex-col gap-4 rounded-[2rem] bg-navy px-8 py-10 md:px-12">
        <p className="font-mono text-base text-sun">// Currently learning</p>
        <div className="flex flex-wrap gap-2">
          {["Linux", "Cloud", "Data engineering", "Postgres"].map((t) => (
            <span key={t} className="rounded-full border border-[#8FA2E8] px-4 py-2 font-mono text-sm text-white">
              {t}
            </span>
          ))}
        </div>
      </section>


    </>
  );
}
