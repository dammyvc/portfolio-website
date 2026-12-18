import { site } from "@/lib/site";

export default function Footer() {
  return (
    <footer className="py-8 text-center font-mono text-sm text-muted">
      © {new Date().getFullYear()} {site.name} · Built with Next.js
    </footer>
  );
}
