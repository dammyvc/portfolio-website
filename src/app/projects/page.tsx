import type { Metadata } from "next";
import ProjectGrid from "@/components/ProjectGrid";

export const metadata: Metadata = { title: "Projects" };

export default function ProjectsPage() {
  return (
    <>
      <header className="flex flex-col gap-3 pt-4">
        <p className="font-mono text-base text-brand">// Projects</p>
        <h1 className="text-5xl font-bold leading-tight md:text-6xl">Things I&apos;ve built</h1>
        {/* <p className="max-w-xl text-xl leading-relaxed text-muted">
          Each project has the problem, the architecture, what went wrong and what I learned.
        </p> */}
        <p className="max-w-xl text-xl leading-relaxed text-muted">
          Projects will be shared soon.
        </p>
      </header>
      {/* <ProjectGrid /> */}
    </>
  );
}
