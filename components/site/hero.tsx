"use client";

import { motion, useMotionValue, useSpring, useTransform } from "motion/react";
import { useEffect } from "react";

const headline = ["Yazılım.", "Zanaat.", "Detay."];

const stats = [
  { n: "42", suf: "+", label: "Tamamlanan proje" },
  { n: "6", suf: "hf", label: "Ortalama süre" },
  { n: "98", suf: "%", label: "Tekrar çalışma" },
];

export function Hero() {
  const mx = useMotionValue(0.5);
  const my = useMotionValue(0.5);
  const smx = useSpring(mx, { stiffness: 40, damping: 20 });
  const smy = useSpring(my, { stiffness: 40, damping: 20 });
  const glowX = useTransform(smx, (v) => `${v * 100}%`);
  const glowY = useTransform(smy, (v) => `${v * 100}%`);

  useEffect(() => {
    function move(e: MouseEvent) {
      mx.set(e.clientX / window.innerWidth);
      my.set(e.clientY / window.innerHeight);
    }
    window.addEventListener("mousemove", move);
    return () => window.removeEventListener("mousemove", move);
  }, [mx, my]);

  return (
    <section className="relative min-h-svh flex flex-col justify-between overflow-hidden pt-40 pb-16 px-6">
      {/* backdrop */}
      <div className="absolute inset-0 grid-pattern" />
      <motion.div
        aria-hidden
        className="absolute inset-0 pointer-events-none"
        style={{
          background: useTransform([glowX, glowY], ([x, y]) =>
            `radial-gradient(600px 400px at ${x} ${y}, oklch(0.87 0.24 130 / 0.28), transparent 60%)`
          ),
        }}
      />
      <div className="absolute inset-0 grain" />

      <div className="relative max-w-[1400px] mx-auto w-full grid grid-cols-1 md:grid-cols-[1fr_auto] gap-8 items-start">
        <div>
          {/* eyebrow */}
          <motion.div
            initial={{ opacity: 0, y: 8 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.35, duration: 0.6 }}
            className="flex items-center gap-3 text-[11px] tracking-[0.22em] uppercase text-muted-foreground mb-8 font-mono"
          >
            <span className="w-8 h-px bg-foreground/50" />
            İstanbul · Uzaktan · Kuruluş 2019
          </motion.div>

          {/* headline: word-by-word stagger */}
          <h1 className="font-display font-medium leading-[0.88] tracking-[-0.03em] text-[clamp(64px,12vw,220px)]">
            {headline.map((word, i) => (
              <span key={i} className="block overflow-hidden">
                <motion.span
                  className={`block ${i === 2 ? "text-accent-foreground bg-accent px-4 md:px-6 pb-4 -mb-4 rounded-lg w-fit" : ""}`}
                  initial={{ y: "110%" }}
                  animate={{ y: 0 }}
                  transition={{
                    duration: 0.9,
                    ease: [0.2, 0.9, 0.2, 1],
                    delay: 0.25 + i * 0.14,
                  }}
                >
                  {word}
                </motion.span>
              </span>
            ))}
          </h1>

          <motion.p
            initial={{ opacity: 0, y: 8 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.85, duration: 0.7 }}
            className="mt-10 max-w-md text-foreground/70 text-[15px] leading-relaxed"
          >
            Küçük, yüksek yoğunlukta bir web stüdyosu.
            Startup&apos;lar ve yeni markalar için siteleri, uygulamaları
            ve iç sistemleri elden geçiriyoruz.
          </motion.p>

          <motion.form
            initial={{ opacity: 0, y: 12 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 1, duration: 0.7 }}
            onSubmit={(e) => {
              e.preventDefault();
              const btn = e.currentTarget.querySelector("button");
              if (btn) btn.innerText = "teşekkürler ✓";
            }}
            className="mt-8 max-w-md group flex items-center rounded-full border border-border bg-card/70 backdrop-blur pl-5 pr-1.5 py-1.5 focus-within:border-foreground/40 transition-colors"
          >
            <input
              type="email"
              required
              placeholder="e-posta ile başla — 24 saatte cevap"
              className="flex-1 bg-transparent outline-none text-sm py-2 placeholder:text-muted-foreground/70"
            />
            <button
              type="submit"
              className="rounded-full bg-foreground text-background px-4 py-2 text-xs font-medium tracking-wide hover:bg-accent hover:text-accent-foreground transition-colors"
            >
              Devam et
            </button>
          </motion.form>
        </div>

        <motion.div
          initial={{ opacity: 0, x: 20 }}
          animate={{ opacity: 1, x: 0 }}
          transition={{ delay: 0.55, duration: 0.7 }}
          className="hidden md:flex flex-col items-end text-right text-[13px] text-muted-foreground max-w-[240px] pt-3"
        >
          <div className="font-mono text-[10px] tracking-[0.2em] uppercase text-foreground/60 mb-3">
            \\ v.2026.07
          </div>
          <p className="leading-relaxed">
            Beş kişilik bir ekip. Site, dashboard ve rebrand üzerine
            odaklandığımız üç ihtisas. Yılda 12&apos;den fazla proje almıyoruz.
          </p>
          <div className="mt-6 flex items-center gap-2">
            <span className="h-1.5 w-1.5 rounded-full bg-emerald-500" />
            <span className="text-xs text-foreground/80">Kasım için 2 slot</span>
          </div>
        </motion.div>
      </div>

      {/* stats */}
      <div className="relative max-w-[1400px] mx-auto w-full grid grid-cols-3 gap-6 md:gap-16 pt-16 md:pt-24 border-t border-border/70">
        {stats.map((s, i) => (
          <motion.div
            key={s.label}
            initial={{ opacity: 0, y: 16 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 1.1 + i * 0.1, duration: 0.7 }}
            className="pt-6"
          >
            <div className="font-display leading-none tracking-[-0.02em] text-[clamp(48px,7vw,110px)]">
              {s.n}<span className="text-accent-foreground bg-accent px-2 rounded-md ml-1 text-[0.7em] align-top">{s.suf}</span>
            </div>
            <div className="mt-3 text-[10px] tracking-[0.22em] uppercase text-muted-foreground font-mono">
              {s.label}
            </div>
          </motion.div>
        ))}
      </div>
    </section>
  );
}
