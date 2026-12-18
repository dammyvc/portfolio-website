import Image from "next/image";
import { badges } from "@/lib/badges";

const tile =
  "flex h-full flex-col items-center gap-3 rounded-3xl border border-line bg-surface p-4 text-center";

export default function BadgeGrid() {
  return (
    <ul className="flex flex-wrap justify-center gap-4">
      {badges.map((b, i) => {
        const content = (
          <>
            <div className="flex size-20 items-center justify-center overflow-hidden rounded-full bg-ground">
              {b.image ? (
                <Image src={b.image} alt={`${b.name} badge`} width={100} height={100} className="size-full object-contain" />
              ) : (
                <span className="font-mono text-xs text-muted">Badge</span>
              )}
            </div>
            <p className="font-bold leading-snug">{b.name}</p>
            <p className="font-mono text-sm text-muted">{b.issuer}</p>
          </>
        );
        return (
          <li key={i} className="w-[calc((100%_-_1rem)/2)] sm:w-[calc((100%_-_3rem)/4)] lg:w-[calc((100%_-_6rem)/7)]">
            {b.href ? (
              <a href={b.href} target="_blank" rel="noopener noreferrer" className={`${tile} hover:border-ink`}>
                {content}
              </a>
            ) : (
              <div className={tile}>{content}</div>
            )}
          </li>
        );
      })}
    </ul>
  );
}
