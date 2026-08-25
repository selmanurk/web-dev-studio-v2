"use client";

import { motion } from "motion/react";

const works = [
  {
    name: "Havsa",
    kind: "SaaS panel",
    meta: "2026 · dashboard · react",
    img: "https://images.unsplash.com/photo-1551288049-bebda4e38f71?w=1400&q=85&auto=format",
    tall: false,
  },
  {
    name: "Kıyı",
    kind: "pazaryeri",
    meta: "2026 · e-ticaret · next.js",
    img: "https://images.unsplash.com/photo-1467232004584-a241de8bcf5d?w=1400&q=85&auto=format",
    tall: false,
  },
  {
    name: "Nova",
    kind: "marka + web",
    meta: "2025 · rebrand · sanity + next.js · 3 ay",
    img: "https://images.unsplash.com/photo-1487014679447-9f8336841d58?w=2000&q=85&auto=format",
    wide: true,
  },
  {
    name: "Derya Labs",
    kind: "tanıtım",
    meta: "2025 · marketing site · astro",
    img: "https://images.unsplash.com/photo-1517245386807-bb43f82c33c4?w=1400&q=85&auto=format",
    tall: true,
  },
  {
    name: "Meram",
    kind: "e-ticaret",
    meta: "2025 · shopify hydrogen · 6 hf",
    img: "https://images.unsplash.com/photo-1522252234503-e356532cafd5?w=1400&q=85&auto=format",
    tall: false,
  },
];

export function Works() {
  return (
    <section id="isler" className="relative px-6 py-32 md:py-40 bg-secondary/30 border-y border-border">
      <div className="max-w-[1400px] mx-auto">
        <div className="grid md:grid-cols-[auto_1fr] gap-6 md:gap-16 items-baseline mb-16 md:mb-24">
          <div>
            <div className="font-mono text-[11px] tracking-widest text-muted-foreground mb-4">
              02 / SEÇİLMİŞ İŞLER
            </div>
            <h2 className="font-display font-medium leading-[0.95] tracking-[-0.02em] text-[clamp(44px,6vw,88px)]">
              Son <em className="not-italic text-foreground/50">vakalar.</em>
            </h2>
          </div>
          <p className="text-foreground/70 max-w-md justify-self-end text-[15px] leading-relaxed">
            2024–2026 arası tamamlanan bir avuç iş.
            Detayı derin, karar yalın.
          </p>
        </div>

        <div className="grid md:grid-cols-3 gap-6">
          {works.map((w, i) => (
            <motion.a
              href="#"
              key={w.name}
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, margin: "-80px" }}
              transition={{ duration: 0.8, delay: i * 0.08, ease: [0.2, 0.9, 0.2, 1] }}
              className={`group block ${w.wide ? "md:col-span-3" : ""} ${w.tall ? "md:row-span-2" : ""}`}
            >
              <div className={`relative overflow-hidden rounded-xl border border-border bg-card ${w.wide ? "aspect-[21/9]" : w.tall ? "aspect-[3/4]" : "aspect-[4/3]"}`}>
                <motion.img
                  src={w.img}
                  alt={w.name}
                  className="absolute inset-0 h-full w-full object-cover"
                  initial={{ scale: 1.05 }}
                  whileHover={{ scale: 1.12 }}
                  transition={{ duration: 1.5, ease: [0.2, 0.9, 0.2, 1] }}
                />
                <div className="absolute inset-0 bg-gradient-to-b from-transparent to-foreground/40" />
                <div className="absolute top-4 left-4 flex items-center gap-2">
                  <span className="font-mono text-[10px] uppercase tracking-widest bg-background/85 backdrop-blur-sm text-foreground px-2.5 py-1 rounded">
                    {String(i + 1).padStart(2, "0")}
                  </span>
                </div>
                <div className="absolute top-4 right-4 opacity-0 group-hover:opacity-100 transition-opacity">
                  <div className="rounded-full bg-accent text-accent-foreground h-9 w-9 flex items-center justify-center">
                    <svg width="14" height="14" viewBox="0 0 14 14" fill="none">
                      <path d="M2 12L12 2M12 2H4M12 2V10" stroke="currentColor" strokeWidth="1.6" strokeLinecap="round" />
                    </svg>
                  </div>
                </div>
              </div>
              <div className="mt-4 flex items-start justify-between gap-4">
                <div>
                  <h4 className="font-display text-[24px] leading-tight tracking-[-0.01em]">
                    {w.name} <em className="not-italic text-foreground/50">· {w.kind}</em>
                  </h4>
                  <div className="mt-1.5 font-mono text-[11px] tracking-wider text-muted-foreground">
                    {w.meta}
                  </div>
                </div>
                <motion.span
                  className="text-foreground/60 mt-1"
                  initial={{ x: 0, y: 0 }}
                  whileHover={{ x: 4, y: -4 }}
                >
                  ↗
                </motion.span>
              </div>
            </motion.a>
          ))}
        </div>
      </div>
    </section>
  );
}
