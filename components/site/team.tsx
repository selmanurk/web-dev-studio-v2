"use client";

import { motion } from "motion/react";

const team = [
  { name: "Selin Aras", role: "Kurucu · üretim yönetimi", since: "'19" },
  { name: "Barış Deniz", role: "Tasarım baş yardımcısı", since: "'21" },
  { name: "Ela Kaya", role: "Kıdemli mühendis · frontend", since: "'22" },
  { name: "Tayfun Öz", role: "Sistemler · altyapı", since: "'23" },
  { name: "Nihan Er", role: "Ürün tasarımcı", since: "'24" },
];

export function Team() {
  return (
    <section id="ekip" className="relative px-6 py-32 md:py-40">
      <div className="max-w-[1400px] mx-auto grid md:grid-cols-[1.3fr_1fr] gap-16 md:gap-24 items-center">
        <div>
          <div className="font-mono text-[11px] tracking-widest text-muted-foreground mb-4">
            04 / KİMİZ
          </div>
          <h2 className="font-display font-medium leading-[0.95] tracking-[-0.02em] text-[clamp(40px,5vw,72px)] mb-8">
            Beş kişilik<br />
            bir <em className="not-italic text-foreground/50">ekip.</em>
          </h2>
          <p className="text-foreground/70 max-w-md text-[15px] leading-relaxed mb-4">
            Beş kişilik bir stüdyoyuz — üretici, tasarımcı ve mühendisler.
            Aynı odayı paylaşan bir ekibin verebileceği kaliteyle,
            uzaktan bir stüdyonun esnekliğini bir arada tutuyoruz.
          </p>
          <p className="text-foreground/70 max-w-md text-[15px] leading-relaxed">
            İki büyük müşteri, iki-üç kısa vaka, ve bir de zamansız
            iç projelerimiz. Yılda 12&apos;den fazla iş almıyoruz.
          </p>
        </div>

        <div className="rounded-2xl border border-border overflow-hidden bg-card/50">
          {team.map((m, i) => (
            <motion.div
              key={m.name}
              initial={{ opacity: 0, x: 12 }}
              whileInView={{ opacity: 1, x: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.6, delay: i * 0.08 }}
              whileHover={{ backgroundColor: "oklch(0.94 0.008 90)" }}
              className={`relative flex items-center justify-between p-5 md:p-6 ${
                i !== team.length - 1 ? "border-b border-border" : ""
              }`}
            >
              <div>
                <div className="font-display text-[19px] leading-none">{m.name}</div>
                <div className="font-mono text-[11px] tracking-wider text-muted-foreground mt-1">{m.role}</div>
              </div>
              <span className="font-mono text-[11px] tracking-wider text-muted-foreground">{m.since} —</span>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}
