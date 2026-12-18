"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { site } from "@/lib/site";

const links = [
  ["Home", "/"],
  ["Projects", "/projects"],
  ["Blog", "/blog"],
  ["About", "/about"],
] as const;

export default function Nav() {
  const pathname = usePathname();
  const isActive = (href: string) => (href === "/" ? pathname === "/" : pathname.startsWith(href));

  return (
    <nav className="flex flex-wrap items-center justify-between gap-4 pt-6">
      <Link href="/" className="font-mono text-lg font-medium">
        &lt;/&gt; {site.initials}
      </Link>
      <div className="flex gap-1 rounded-full border border-line bg-surface p-1">
        {links.map(([label, href]) => (
          <Link
            key={href}
            href={href}
            aria-current={isActive(href) ? "page" : undefined}
            className={`rounded-full px-5 py-2.5 font-medium ${isActive(href) ? "bg-sun text-on-sun" : "hover:bg-ground"}`}
          >
            {label}
          </Link>
        ))}
      </div>
      <a href="/Oluwadamilola Vera-Cruz_CV v2.pdf" target="_blank" className="rounded-full bg-action px-6 py-3 font-medium text-white">
        Resume ↗
      </a>
    </nav>
  );
}
