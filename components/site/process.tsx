"use client";

import { motion } from "motion/react";

const steps = [
  { n: "01", when: "Hafta 1", title: "Keşif", body: "Kod, veri, marka, hedef. Şantiyeyi görüyoruz. Sonda 'ne yapıyoruz, neyi yapmıyoruz' belgesi çıkıyor." },
  { n: "02", when: "Hafta 2", title: "Tasarım sistemi", body: "Tipografi, renk, komponent kütüphanesi. Statik değil — canlı, kod içinde, gerçek veriyle." },
  { n: "03", when: "Hafta 3-6", title: "Üretim", body: "Haftalık demo, canlı staging. Yavaş iyileştirme değil, hızlı iterasyon." },
  { n: "04", when: "Teslim", title: "Yayın & bakım", body: "Devir teslim, dökümantasyon, izleme. İlk 90 gün tepki süresi 24 saat." },
];

export function Process() {
  return (
    <section id="surec" className="relative px-6 py-32 md:py-40">
      <div className="max-w-[1400px] mx-auto">
        <div className="grid md:grid-cols-[auto_1fr] gap-6 md:gap-16 items-baseline mb-16 md:mb-24">
          <div>
            <div className="font-mono text-[11px] tracking-widest text-muted-foreground mb-4">
              03 / NASIL ÇALIŞIYORUZ
            </div>
            <h2 className="font-display font-medium leading-[0.95] tracking-[-0.02em] text-[clamp(44px,6vw,88px)]">
              Dört durak,<br />
              <span className="text-foreground/50">bir sprint.</span>
            </h2>
          </div>
          <p className="text-foreground/70 max-w-md justify-self-end text-[15px] leading-relaxed">
            Uzun toplantılar değil; net dönemeçler. Her ürün için
            ortalama 4-8 hafta.
          </p>
        </div>

        {/* connector line + steps */}
        <div className="relative">
          <motion.div
            initial={{ scaleX: 0 }}
            whileInView={{ scaleX: 1 }}
            viewport={{ once: true, margin: "-100px" }}
            transition={{ duration: 1.4, ease: [0.2, 0.9, 0.2, 1] }}
            style={{ transformOrigin: "left" }}
            className="hidden md:block absolute top-8 left-0 right-0 h-px bg-gradient-to-r from-foreground/30 via-foreground/20 to-transparent"
          />

          <div className="grid md:grid-cols-4 gap-8 md:gap-6">
            {steps.map((s, i) => (
              <motion.div
                key={s.n}
                initial={{ opacity: 0, y: 24 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, margin: "-80px" }}
                transition={{ duration: 0.7, delay: 0.2 + i * 0.15, ease: [0.2, 0.9, 0.2, 1] }}
                className="relative"
              >
                <div className="relative w-16 h-16 rounded-full bg-background border border-border flex items-center justify-center mb-6">
                  <span className="font-mono text-xs tracking-widest text-foreground/80">{s.n}</span>
                  {i === 0 && (
                    <span className="absolute inset-0 rounded-full border-2 border-accent animate-pulse" />
                  )}
                </div>
                <div className="font-mono text-[10px] tracking-[0.2em] uppercase text-accent-foreground bg-accent inline-block px-2 py-1 rounded mb-3">
                  {s.when}
                </div>
                <h3 className="font-display text-[24px] leading-tight tracking-[-0.01em] mb-2">
                  {s.title}
                </h3>
                <p className="text-foreground/65 text-[14px] leading-relaxed max-w-[280px]">
                  {s.body}
                </p>
              </motion.div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
