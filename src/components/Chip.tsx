export default function Chip({ children, active = false }: { children: React.ReactNode; active?: boolean }) {
  return (
    <span
      className={`inline-block rounded-full border px-4 py-2 font-mono text-sm ${
        active ? "border-ink bg-sun text-on-sun" : "border-line bg-surface text-ink"
      }`}
    >
      {children}
    </span>
  );
}
