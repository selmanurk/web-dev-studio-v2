"use client";

import { motion } from "motion/react";
import { Code, LayoutDashboard, Wand2 } from "lucide-react";

const services = [
  {
    icon: LayoutDashboard,
    title: "Ürün sitesi & landing",
    desc: "Marka ile teknik detayın buluştuğu ana sayfalar. SEO, performans, i18n ve CMS dahil, kurulumdan yayına.",
    tag: "next.js · sanity · vercel",
    span: "md:col-span-2 md:row-span-1",
    accent: true,
  },
  {
    icon: Code,
    title: "Web uygulaması",
    desc: "SaaS panelleri, admin, iç sistemler. Yetkilendirme, ödeme, veri modeli, telemetri.",
    tag: "react · postgres · trpc",
    span: "md:col-span-2 md:row-span-1",
  },
  {
    icon: Wand2,
    title: "Rebrand & yeniden yapım",
    desc: "Miras kodun ötesine geç. Marka, IA, tasarım sistemi, altyapı — üçünü aynı sprint'te.",
    tag: "audit → sistem → migration",
    span: "md:col-span-2 md:row-span-1",
  },
];

export function Services() {
  return (
    <section id="hizmetler" className="relative px-6 py-32 md:py-40">
      <div className="max-w-[1400px] mx-auto">
        <div className="grid md:grid-cols-[auto_1fr] gap-6 md:gap-16 items-baseline mb-16 md:mb-24">
          <div>
            <div className="font-mono text-[11px] tracking-widest text-muted-foreground mb-4">
              01 / NE YAPIYORUZ
            </div>
            <h2 className="font-display font-medium leading-[0.95] tracking-[-0.02em] text-[clamp(44px,6vw,88px)]">
              Üç ihtisas,<br />
              <span className="text-foreground/50">bir stüdyo.</span>
            </h2>
          </div>
          <p className="text-foreground/70 max-w-md justify-self-end text-[15px] leading-relaxed">
            Site ve app tasarımından üretime, çekirdek altyapıya kadar.
            Odaklı ekiplerle sıkı üretim.
          </p>
        </div>

        <div className="grid md:grid-cols-6 gap-3">
          {services.map((s, i) => (
            <motion.div
              key={s.title}
              initial={{ opacity: 0, y: 24 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, margin: "-80px" }}
              transition={{ duration: 0.7, delay: i * 0.1, ease: [0.2, 0.9, 0.2, 1] }}
              whileHover={{ y: -4 }}
              className={`group relative ${s.span} rounded-2xl border border-border bg-card/50 hover:bg-card p-8 md:p-10 min-h-[280px] flex flex-col justify-between transition-colors overflow-hidden`}
            >
              {s.accent && (
                <div className="absolute -top-16 -right-16 w-56 h-56 rounded-full bg-accent/40 blur-3xl opacity-70 group-hover:opacity-100 transition-opacity" />
              )}
              <div className="relative">
                <div className="inline-flex h-10 w-10 items-center justify-center rounded-lg bg-foreground/5 border border-border/50">
                  <s.icon className="h-5 w-5 text-foreground/80" strokeWidth={1.5} />
                </div>
              </div>
              <div className="relative">
                <h3 className="font-display font-medium text-[26px] leading-[1.05] tracking-[-0.01em] mb-3">
                  {s.title}
                </h3>
                <p className="text-foreground/65 text-[14px] leading-relaxed mb-6 max-w-md">
                  {s.desc}
                </p>
                <div className="font-mono text-[11px] tracking-wider text-muted-foreground/80 border-t border-border/60 pt-4">
                  / {s.tag}
                </div>
              </div>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}
