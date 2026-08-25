"use client";

import { motion, useMotionValueEvent, useScroll, useSpring, useMotionValue } from "motion/react";
import { useState, useRef, type ReactNode } from "react";

const items = [
  { href: "#hizmetler", label: "Hizmetler" },
  { href: "#isler", label: "İşler" },
  { href: "#surec", label: "Süreç" },
  { href: "#ekip", label: "Ekip" },
];

function MagneticLink({ href, children }: { href: string; children: ReactNode }) {
  const ref = useRef<HTMLAnchorElement>(null);
  const x = useMotionValue(0);
  const y = useMotionValue(0);
  const sx = useSpring(x, { stiffness: 350, damping: 22 });
  const sy = useSpring(y, { stiffness: 350, damping: 22 });

  function onMove(e: React.MouseEvent<HTMLAnchorElement>) {
    const r = ref.current?.getBoundingClientRect();
    if (!r) return;
    x.set((e.clientX - (r.left + r.width / 2)) * 0.3);
    y.set((e.clientY - (r.top + r.height / 2)) * 0.3);
  }
  function onLeave() { x.set(0); y.set(0); }

  return (
    <motion.a
      ref={ref}
      href={href}
      onMouseMove={onMove}
      onMouseLeave={onLeave}
      style={{ x: sx, y: sy }}
      className="relative px-3 py-1.5 text-sm text-foreground/70 hover:text-foreground transition-colors"
    >
      {children}
    </motion.a>
  );
}

export function SiteNav() {
  const { scrollY } = useScroll();
  const [scrolled, setScrolled] = useState(false);

  useMotionValueEvent(scrollY, "change", (v) => setScrolled(v > 20));

  return (
    <motion.nav
      initial={{ y: -40, opacity: 0 }}
      animate={{ y: 0, opacity: 1 }}
      transition={{ duration: 0.7, ease: [0.2, 0.9, 0.2, 1], delay: 0.1 }}
      className="fixed top-0 inset-x-0 z-50 px-6 pt-4"
    >
      <motion.div
        animate={{
          maxWidth: scrolled ? 720 : 1400,
          backgroundColor: scrolled
            ? "oklch(0.99 0.005 90 / 0.85)"
            : "oklch(0.99 0.005 90 / 0.55)",
          borderColor: scrolled ? "oklch(0.86 0.01 90)" : "oklch(0.86 0.01 90 / 0.6)",
        }}
        transition={{ duration: 0.5, ease: [0.2, 0.9, 0.2, 1] }}
        className="mx-auto rounded-full border backdrop-blur-xl px-3 py-2 pl-5 flex items-center gap-2"
      >
        <a href="#" className="font-display font-medium text-lg tracking-tight mr-4">
          vira<span className="text-accent">.</span>
        </a>
        <div className="hidden md:flex items-center gap-0.5 mr-auto">
          {items.map((it) => (
            <MagneticLink key={it.href} href={it.href}>{it.label}</MagneticLink>
          ))}
        </div>
        <div className="hidden md:flex items-center gap-3 text-xs text-muted-foreground pl-4 border-l border-border/60 ml-2">
          <span className="relative flex h-2 w-2">
            <span className="absolute inset-0 rounded-full bg-emerald-400/70 animate-ping" />
            <span className="relative rounded-full h-2 w-2 bg-emerald-500" />
          </span>
          <span className="uppercase tracking-widest text-[10px]">2 slot açık</span>
        </div>
        <a
          href="#kontakt"
          className="ml-2 rounded-full bg-foreground text-background px-4 py-2 text-xs font-medium tracking-wide hover:bg-accent hover:text-accent-foreground transition-colors flex items-center gap-1.5"
        >
          Bir proje başlat
          <svg width="10" height="10" viewBox="0 0 10 10" fill="none" className="translate-y-[0.5px]">
            <path d="M1 9L9 1M9 1H3M9 1V7" stroke="currentColor" strokeWidth="1.4" strokeLinecap="round" />
          </svg>
        </a>
      </motion.div>
    </motion.nav>
  );
}
