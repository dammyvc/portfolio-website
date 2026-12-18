"use client";

import { useEffect, useState } from "react";

export default function ShareButtons({ url, title }: { url: string; title: string }) {
  const [copied, setCopied] = useState(false);
  const [canShare, setCanShare] = useState(false);

  useEffect(() => {
    setCanShare(typeof navigator !== "undefined" && "share" in navigator);
  }, []);

  async function copy() {
    try {
      await navigator.clipboard.writeText(url);
      setCopied(true);
      setTimeout(() => setCopied(false), 2000);
    } catch {
      /* clipboard blocked: ignore */
    }
  }

  const enc = encodeURIComponent;
  const btn = "rounded-full border border-ink px-6 py-3 font-medium hover:bg-sun hover:text-on-sun";

  return (
    <div className="flex flex-wrap items-center gap-3 border-t border-line pt-6">
      <span className="font-mono text-sm text-muted">Share</span>
      <button type="button" onClick={copy} className={btn}>
        {copied ? "Copied" : "Copy link"}
      </button>
      {canShare && (
        <button type="button" className={btn} onClick={() => navigator.share({ title, url }).catch(() => {})}>
          Share…
        </button>
      )}
      <a className={btn} target="_blank" rel="noopener noreferrer" href={`https://twitter.com/intent/tweet?url=${enc(url)}&text=${enc(title)}`}>
        X ↗
      </a>
      <a className={btn} target="_blank" rel="noopener noreferrer" href={`https://www.linkedin.com/sharing/share-offsite/?url=${enc(url)}`}>
        LinkedIn ↗
      </a>
    </div>
  );
}
