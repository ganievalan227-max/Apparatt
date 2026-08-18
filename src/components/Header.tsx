import { useEffect, useState } from "react";
import { IconCart, IconPhone } from "./Icons";

const NAV = [
  { label: "Каталог", href: "#catalog" },
  { label: "Почему мы", href: "#benefits" },
  { label: "Trade-in", href: "#tradein" },
  { label: "Отзывы", href: "#reviews" },
];

export default function Header({ cartCount }: { cartCount: number }) {
  const [scrolled, setScrolled] = useState(false);

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 24);
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  return (
    <header
      className={`fixed top-0 inset-x-0 z-50 transition-all duration-500 ${
        scrolled
          ? "bg-ink/85 backdrop-blur-md border-b border-line py-3"
          : "bg-transparent py-5"
      }`}
    >
      <div className="mx-auto max-w-7xl px-5 md:px-8 flex items-center justify-between gap-6">
        <a href="#top" className="flex items-baseline gap-1 group">
          <span className="font-display font-bold text-lg md:text-xl tracking-tight text-snow group-hover:text-ember transition-colors">
            АППАРАТ
          </span>
          <span className="text-ember text-xl leading-none group-hover:rotate-90 transition-transform duration-300 inline-block">
            *
          </span>
        </a>

        <nav className="hidden md:flex items-center gap-7">
          {NAV.map((n) => (
            <a
              key={n.href}
              href={n.href}
              className="relative text-sm text-fog hover:text-snow transition-colors after:absolute after:-bottom-1 after:left-0 after:h-[2px] after:w-0 after:bg-ember after:transition-all after:duration-300 hover:after:w-full"
            >
              {n.label}
            </a>
          ))}
        </nav>

        <div className="flex items-center gap-3">
          <a
            href="tel:+74951203838"
            className="hidden lg:flex items-center gap-2 text-sm text-fog hover:text-ember transition-colors"
          >
            <IconPhone className="w-4 h-4" />
            +7 (495) 120-38-38
          </a>

          <button
            type="button"
            data-hover
            className="relative flex items-center gap-2 rounded-full border border-line bg-coal/70 px-4 py-2.5 text-sm font-semibold text-snow hover:border-ember hover:text-ember transition-colors"
            aria-label="Корзина"
          >
            <IconCart className="w-[18px] h-[18px]" />
            <span className="hidden sm:inline">Корзина</span>
            {cartCount > 0 && (
              <span
                key={cartCount}
                className="animate-pop absolute -top-1.5 -right-1.5 min-w-5 h-5 px-1 rounded-full bg-ember text-ink text-[11px] font-bold flex items-center justify-center"
              >
                {cartCount}
              </span>
            )}
          </button>
        </div>
      </div>
    </header>
  );
}
