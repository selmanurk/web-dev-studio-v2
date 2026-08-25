"use client";

import { motion, useMotionValue, useSpring } from "motion/react";
import { useRef } from "react";

function MagneticButton() {
  const ref = useRef<HTMLAnchorElement>(null);
  const x = useMotionValue(0);
  const y = useMotionValue(0);
  const sx = useSpring(x, { stiffness: 220, damping: 15 });
  const sy = useSpring(y, { stiffness: 220, damping: 15 });

  return (
    <motion.a
      ref={ref}
      href="mailto:merhaba@vira.studio"
      onMouseMove={(e) => {
        const r = ref.current?.getBoundingClientRect();
        if (!r) return;
        x.set((e.clientX - (r.left + r.width / 2)) * 0.4);
        y.set((e.clientY - (r.top + r.height / 2)) * 0.4);
      }}
      onMouseLeave={() => { x.set(0); y.set(0); }}
      style={{ x: sx, y: sy }}
      className="group inline-flex items-center gap-4 rounded-full bg-foreground text-background pl-8 pr-3 py-3 text-base font-medium hover:bg-accent hover:text-accent-foreground transition-colors"
    >
      merhaba@vira.studio
      <span className="flex h-11 w-11 items-center justify-center rounded-full bg-background/10 group-hover:bg-foreground/10 transition-colors">
        <motion.svg
          width="16" height="16" viewBox="0 0 16 16" fill="none"
          initial={{ x: 0, y: 0 }}
          whileHover={{ x: 2, y: -2 }}
        >
          <path d="M3 13L13 3M13 3H5M13 3v8" stroke="currentColor" strokeWidth="1.6" strokeLinecap="round" />
        </motion.svg>
      </span>
    </motion.a>
  );
}

export function Contact() {
  return (
    <section id="kontakt" className="relative overflow-hidden px-6 py-32 md:py-48">
      <div className="absolute inset-0 grid-pattern opacity-70" />
      <div
        aria-hidden
        className="absolute inset-0 pointer-events-none"
        style={{
          background:
            "radial-gradient(500px 400px at 50% 60%, oklch(0.87 0.24 130 / 0.35), transparent 70%)",
        }}
      />
      <div className="absolute inset-0 grain" />

      <div className="relative max-w-[1200px] mx-auto text-center">
        <div className="font-mono text-[11px] tracking-widest text-muted-foreground mb-6">
          05 / BİZE YAZIN
        </div>

        <h2 className="font-display font-medium leading-[0.9] tracking-[-0.025em] text-[clamp(60px,10vw,180px)]">
          <span className="block overflow-hidden">
            <motion.span
              initial={{ y: "100%" }}
              whileInView={{ y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.9, ease: [0.2, 0.9, 0.2, 1] }}
              className="block"
            >
              Bir <em className="not-italic text-foreground/50">proje</em>
            </motion.span>
          </span>
          <span className="block overflow-hidden">
            <motion.span
              initial={{ y: "100%" }}
              whileInView={{ y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.9, delay: 0.1, ease: [0.2, 0.9, 0.2, 1] }}
              className="block"
            >
              düşünüyor musunuz?
            </motion.span>
          </span>
        </h2>

        <motion.p
          initial={{ opacity: 0, y: 12 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6, delay: 0.4 }}
          className="mt-8 max-w-md mx-auto text-foreground/70 text-[15px] leading-relaxed"
        >
          Küçük bir landing&apos;den yeniden yapıma kadar — 24 saatte
          cevaplıyoruz, yapamayacağımızı da açıkça söylüyoruz.
        </motion.p>

        <motion.div
          initial={{ opacity: 0, y: 12 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6, delay: 0.55 }}
          className="mt-10 flex justify-center"
        >
          <MagneticButton />
        </motion.div>
      </div>
    </section>
  );
}
