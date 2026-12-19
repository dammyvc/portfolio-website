"use client";

import { useEffect, useState } from "react";
import Giscus from "@giscus/react";

export default function Comments() {
  const [theme, setTheme] = useState<"light" | "dark">("light");

  useEffect(() => {
    const el = document.documentElement;
    const sync = () => setTheme(el.classList.contains("dark") ? "dark" : "light");
    sync();
    const observer = new MutationObserver(sync);
    observer.observe(el, { attributes: true, attributeFilter: ["class"] });
    return () => observer.disconnect();
  }, []);

  const repo = process.env.NEXT_PUBLIC_GISCUS_REPO;
  const repoId = process.env.NEXT_PUBLIC_GISCUS_REPO_ID;
  const category = process.env.NEXT_PUBLIC_GISCUS_CATEGORY;
  const categoryId = process.env.NEXT_PUBLIC_GISCUS_CATEGORY_ID;

  return (
    <section aria-labelledby="comments-title" className="rounded-3xl border border-line bg-surface p-8">
      <h2 id="comments-title" className="mb-4 text-3xl font-bold">
        Comments
      </h2>
      {repo && repoId && category && categoryId ? (
        <Giscus
          repo={repo as `${string}/${string}`}
          repoId={repoId}
          category={category}
          categoryId={categoryId}
          mapping="pathname"
          reactionsEnabled="1"
          inputPosition="top"
          theme={theme}
          lang="en"
          loading="lazy"
        />
      ) : (
        <p className="text-muted">
          Comments are not set up yet. Add your Giscus values to <code>.env.local</code> (see <code>.env.example</code>).
        </p>
      )}
    </section>
  );
}
