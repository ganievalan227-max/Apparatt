import Marquee from "./Marquee";
import { IconPhone, IconSpark, IconTg, IconWa, IconYt } from "./Icons";

const CATALOG_LINKS = [
  { label: "Все модели", href: "#catalog" },
  { label: "Apple", href: "#catalog" },
  { label: "Samsung", href: "#catalog" },
  { label: "Xiaomi", href: "#catalog" },
];

const HELP_LINKS = [
  { label: "Trade-in", href: "#tradein" },
  { label: "Рассрочка 0%", href: "#benefits" },
  { label: "Гарантия", href: "#benefits" },
  { label: "Отзывы", href: "#reviews" },
];

export default function Footer() {
  return (
    <footer className="relative border-t border-line overflow-hidden">
      {/* гигантский бегущий логотип */}
      <div className="border-b border-line py-6 select-none" aria-hidden="true">
        <Marquee
          items={["АППАРАТ", "АППАРАТ"]}
          duration={32}
          itemClassName="font-display font-black uppercase text-[15vw] md:text-[9rem] leading-[0.95] stroke-text"
          separator={<IconSpark className="mx-8 w-10 h-10 md:w-16 md:h-16 text-line" />}
        />
      </div>

      <div className="mx-auto max-w-7xl px-5 md:px-8 py-14 grid gap-10 sm:grid-cols-2 lg:grid-cols-[1.4fr_1fr_1fr_1.2fr]">
        <div>
          <a href="#top" className="flex items-baseline gap-1">
            <span className="font-display font-bold text-xl text-snow">АППАРАТ</span>
            <span className="text-ember text-2xl leading-none">*</span>
          </a>
          <p className="mt-4 max-w-xs text-sm leading-relaxed text-fog">
            Магазин телефонов для тех, кто любит свои гаджеты. Всё в наличии,
            всё по-честному.
          </p>
          <div className="mt-6 flex items-center gap-3">
            {[
              { icon: <IconTg className="w-4 h-4" />, href: "https://t.me/", label: "Telegram" },
              { icon: <IconWa className="w-4 h-4" />, href: "https://wa.me/", label: "WhatsApp" },
              { icon: <IconYt className="w-4 h-4" />, href: "https://youtube.com/", label: "YouTube" },
            ].map((s) => (
              <a
                key={s.label}
                href={s.href}
                target="_blank"
                rel="noreferrer"
                aria-label={s.label}
                className="grid h-10 w-10 place-items-center rounded-full border border-line text-fog transition-all duration-300 hover:border-ember hover:bg-ember hover:text-ink hover:-translate-y-1"
              >
                {s.icon}
              </a>
            ))}
          </div>
        </div>

        <div>
          <div className="font-display text-xs font-bold uppercase tracking-[0.25em] text-fog">
            Каталог
          </div>
          <ul className="mt-5 space-y-3">
            {CATALOG_LINKS.map((l) => (
              <li key={l.label}>
                <a
                  href={l.href}
                  className="group inline-flex items-center gap-2 text-sm text-snow/80 transition-colors hover:text-ember"
                >
                  <span className="h-px w-0 bg-ember transition-all duration-300 group-hover:w-4" />
                  {l.label}
                </a>
              </li>
            ))}
          </ul>
        </div>

        <div>
          <div className="font-display text-xs font-bold uppercase tracking-[0.25em] text-fog">
            Покупателям
          </div>
          <ul className="mt-5 space-y-3">
            {HELP_LINKS.map((l) => (
              <li key={l.label}>
                <a
                  href={l.href}
                  className="group inline-flex items-center gap-2 text-sm text-snow/80 transition-colors hover:text-ember"
                >
                  <span className="h-px w-0 bg-ember transition-all duration-300 group-hover:w-4" />
                  {l.label}
                </a>
              </li>
            ))}
          </ul>
        </div>

        <div>
          <div className="font-display text-xs font-bold uppercase tracking-[0.25em] text-fog">
            Контакты
          </div>
          <ul className="mt-5 space-y-3 text-sm text-snow/80">
            <li>Москва, ул. Пятницкая, 18</li>
            <li>Ежедневно 10:00 — 22:00</li>
            <li>
              <a
                href="tel:+74951203838"
                className="inline-flex items-center gap-2 font-semibold text-snow transition-colors hover:text-ember"
              >
                <IconPhone className="w-4 h-4 text-ember" />
                +7 (495) 120-38-38
              </a>
            </li>
            <li>
              <a
                href="mailto:hello@apparat.store"
                className="transition-colors hover:text-ember"
              >
                hello@apparat.store
              </a>
            </li>
          </ul>
        </div>
      </div>

      <div className="border-t border-line">
        <div className="mx-auto max-w-7xl px-5 md:px-8 py-5 flex flex-col sm:flex-row items-center justify-between gap-3 text-xs text-fog">
          <span>© 2026 «АППАРАТ» — магазин телефонов, где всё в наличии</span>
          <span className="inline-flex items-center gap-2">
            <IconSpark className="w-3 h-3 text-ember" />
            Цены на витрине обновляются каждый день
          </span>
        </div>
      </div>
    </footer>
  );
}
