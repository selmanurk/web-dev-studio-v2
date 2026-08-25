const clients = [
  { name: "Nova", cls: "font-display italic text-3xl" },
  { name: "HAVSA®", cls: "font-mono text-xl tracking-widest" },
  { name: "Meram", cls: "font-display text-3xl" },
  { name: "▲ atlas.eng", cls: "font-mono text-lg" },
  { name: "Kıyı Studios", cls: "font-display italic text-2xl" },
  { name: "— Derya Labs", cls: "font-mono text-xl" },
  { name: "obsidian.", cls: "font-display text-2xl" },
  { name: "SARNIÇ /24", cls: "font-mono text-lg tracking-widest" },
];

export function ClientMarquee() {
  const items = [...clients, ...clients];
  return (
    <section className="relative border-y border-border py-8 overflow-hidden">
      <div className="absolute left-0 top-0 bottom-0 w-24 bg-gradient-to-r from-background to-transparent z-10 pointer-events-none" />
      <div className="absolute right-0 top-0 bottom-0 w-24 bg-gradient-to-l from-background to-transparent z-10 pointer-events-none" />
      <div className="flex gap-16 marquee-track w-max text-foreground/60">
        {items.map((c, i) => (
          <span key={i} className={`${c.cls} whitespace-nowrap`}>{c.name}</span>
        ))}
      </div>
    </section>
  );
}
