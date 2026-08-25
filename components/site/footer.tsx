const cols = [
  {
    h: "Stüdyo",
    items: [
      { href: "#hizmetler", label: "Hizmetler" },
      { href: "#isler", label: "İşler" },
      { href: "#surec", label: "Süreç" },
      { href: "#ekip", label: "Ekip" },
    ],
  },
  {
    h: "Kaynak",
    items: [
      { href: "#", label: "Notlar" },
      { href: "#", label: "Açık kaynak" },
      { href: "#", label: "Kariyer" },
    ],
  },
  {
    h: "Bağlantı",
    items: [
      { href: "mailto:merhaba@vira.studio", label: "merhaba@vira.studio" },
      { href: "#", label: "GitHub" },
      { href: "#", label: "LinkedIn" },
      { href: "#", label: "X / Twitter" },
    ],
  },
];

export function SiteFooter() {
  return (
    <footer className="border-t border-border px-6 pt-16 pb-8">
      <div className="max-w-[1400px] mx-auto">
        <div className="grid md:grid-cols-[2fr_1fr_1fr_1fr] gap-10 pb-12 border-b border-border">
          <div>
            <div className="font-display text-3xl tracking-tight mb-4">
              vira<span className="text-accent">.</span>
            </div>
            <p className="text-foreground/70 text-sm max-w-xs leading-relaxed">
              Küçük, yüksek yoğunlukta bir web stüdyosu.
              Startup&apos;lar ve markalar için dijital ürünler.
            </p>
          </div>
          {cols.map((c) => (
            <div key={c.h}>
              <h5 className="font-mono text-[10px] tracking-[0.22em] uppercase text-muted-foreground mb-5">
                {c.h}
              </h5>
              <ul className="space-y-2.5">
                {c.items.map((it) => (
                  <li key={it.label}>
                    <a href={it.href} className="text-sm text-foreground/80 hover:text-foreground transition-colors">
                      {it.label}
                    </a>
                  </li>
                ))}
              </ul>
            </div>
          ))}
        </div>
        <div className="mt-8 flex flex-col md:flex-row md:items-center md:justify-between gap-3 font-mono text-[11px] text-muted-foreground">
          <span>© 2026 vira studio · istanbul</span>
          <span>v.2026.07 · last commit 3 gün önce</span>
        </div>
      </div>
    </footer>
  );
}
