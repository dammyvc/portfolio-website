import type { Metadata } from "next";
import { Space_Grotesk, JetBrains_Mono } from "next/font/google";
import Nav from "@/components/Nav";
import Footer from "@/components/Footer";
import ThemeToggle from "@/components/ThemeToggle";
import { site } from "@/lib/site";
import "./globals.css";
import { Analytics } from "@vercel/analytics/next"

const sans = Space_Grotesk({ subsets: ["latin"], variable: "--font-grotesk", weight: ["500", "700"] });
const mono = JetBrains_Mono({ subsets: ["latin"], variable: "--font-jbmono", weight: ["400", "500"] });

// Runs before first paint: use the saved choice, else the system setting (prevents a light flash).
const themeScript = `(function(){try{var s=localStorage.getItem('theme');var d=s?s==='dark':window.matchMedia('(prefers-color-scheme: dark)').matches;document.documentElement.classList.toggle('dark',d);document.documentElement.style.colorScheme=d?'dark':'light';}catch(e){}})();`;

export const metadata: Metadata = {
  metadataBase: new URL(site.url),
  title: { default: `${site.name} | ${site.role}`, template: `%s | ${site.name}` },
  description: "Portfolio and blog covering database administration, data engineering and AI engineering.",
  openGraph: { type: "website", siteName: site.name },
};

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="en" className={`${sans.variable} ${mono.variable}`} suppressHydrationWarning>
      <head>
        <script dangerouslySetInnerHTML={{ __html: themeScript }} />
      </head>
      <body className="font-sans antialiased">
        <div className="mx-auto flex min-h-screen max-w-[1180px] flex-col gap-8 px-6 md:px-12">
          <Nav />
          <main className="flex flex-1 flex-col gap-8">{children}</main>
          <Footer />
        </div>
        <ThemeToggle />
        <Analytics/>
      </body>
    </html>
  );
}
