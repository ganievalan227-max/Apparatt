import { useMemo, useState, type CSSProperties } from "react";
import { BRANDS, PRODUCTS, formatPrice, type Product } from "../data/products";
import Reveal from "./Reveal";
import { IconCart, IconSpark } from "./Icons";

function ProductCard({
  product,
  index,
  onAdd,
}: {
  product: Product;
  index: number;
  onAdd: (name: string) => void;
}) {
  return (
    <Reveal delay={(index % 3) * 110} y={40}>
      <article
        className="card-acc group relative flex h-full flex-col overflow-hidden rounded-xl border border-line bg-coal transition-all duration-500 hover:-translate-y-2 hover:border-ember/60"
        style={{ "--acc": `${product.accent}66` } as CSSProperties}
      >
        {/* изображение */}
        <div className="relative aspect-square overflow-hidden bg-panel">
          <div
            className="absolute inset-0 opacity-0 transition-opacity duration-500 group-hover:opacity-25"
            style={{
              background: `radial-gradient(circle at 50% 40%, ${product.accent}, transparent 70%)`,
            }}
            aria-hidden="true"
          />
          <img
            src={product.img}
            alt={product.name}
            loading="lazy"
            className="h-full w-full object-cover transition-transform duration-700 ease-out group-hover:scale-110 group-hover:rotate-2"
          />
          {product.tag && (
            <span
              className="absolute left-3.5 top-3.5 rounded-md px-2.5 py-1 font-display text-[11px] font-bold uppercase tracking-wide text-ink"
              style={{ background: product.accent }}
            >
              {product.tag}
            </span>
          )}
          <span className="absolute right-3.5 top-3.5 rounded-md border border-line bg-ink/70 px-2.5 py-1 text-[11px] font-semibold uppercase tracking-wider text-fog backdrop-blur transition-colors duration-300 group-hover:text-snow group-hover:border-fog/40">
            {product.brand}
          </span>
        </div>

        {/* описание */}
        <div className="flex flex-1 flex-col p-5">
          <h3 className="font-display text-lg font-bold text-snow transition-colors duration-300 group-hover:text-ember">
            {product.name}
          </h3>
          <ul className="mt-2.5 space-y-1">
            {product.specs.map((s) => (
              <li key={s} className="flex items-center gap-2 text-sm text-fog">
                <span className="h-1 w-1 rounded-full bg-ember/70" />
                {s}
              </li>
            ))}
          </ul>

          <div className="mt-auto pt-5">
            <div className="flex items-baseline gap-2.5">
              <span className="font-display text-xl font-bold text-snow">
                {formatPrice(product.price)}
              </span>
              {product.oldPrice && (
                <span className="text-sm text-fog line-through">
                  {formatPrice(product.oldPrice)}
                </span>
              )}
            </div>
            <button
              type="button"
              onClick={() => onAdd(product.name)}
              className="mt-4 flex w-full items-center justify-center gap-2.5 rounded-lg border border-line bg-panel py-3 text-sm font-semibold text-snow transition-all duration-300 hover:border-ember hover:bg-ember hover:text-ink active:scale-[0.97]"
            >
              <IconCart className="w-4 h-4" />
              В корзину
            </button>
          </div>
        </div>
      </article>
    </Reveal>
  );
}

export default function Catalog({ onAdd }: { onAdd: (name: string) => void }) {
  const [brand, setBrand] = useState<string>("Все");

  const filtered = useMemo(
    () =>
      brand === "Все"
        ? PRODUCTS
        : PRODUCTS.filter((p) => p.brand === brand),
    [brand],
  );

  return (
    <section id="catalog" className="relative py-24 md:py-32">
      <div
        className="absolute top-0 left-1/2 -translate-x-1/2 w-[70vw] h-[40vw] rounded-full bg-ember opacity-[0.05] blur-[120px]"
        aria-hidden="true"
      />
      <div className="relative mx-auto max-w-7xl px-5 md:px-8">
        {/* заголовок + фильтры */}
        <div className="flex flex-col lg:flex-row lg:items-end lg:justify-between gap-8">
          <Reveal>
            <div>
              <div className="flex items-center gap-3 text-ember text-xs font-bold uppercase tracking-[0.3em]">
                <IconSpark className="w-3.5 h-3.5" />
                Витрина
              </div>
              <h2 className="mt-4 font-display font-black uppercase leading-none text-4xl md:text-6xl">
                <span className="mask-line">
                  <span>Что сегодня</span>
                </span>
                <span className="mask-line">
                  <span style={{ transitionDelay: "120ms" }}>
                    в <span className="text-ember">наличии</span>
                  </span>
                </span>
              </h2>
            </div>
          </Reveal>

          <Reveal delay={150}>
            <div className="flex flex-wrap gap-2">
              {BRANDS.map((b) => (
                <button
                  key={b}
                  type="button"
                  onClick={() => setBrand(b)}
                  className={`rounded-full border px-4 py-2 text-sm font-semibold transition-all duration-300 ${
                    brand === b
                      ? "border-ember bg-ember text-ink"
                      : "border-line bg-coal text-fog hover:border-ember/60 hover:text-snow"
                  }`}
                >
                  {b}
                </button>
              ))}
            </div>
          </Reveal>
        </div>

        {/* сетка товаров */}
        <div className="mt-14 grid sm:grid-cols-2 lg:grid-cols-3 gap-5 md:gap-6">
          {filtered.map((p, i) => (
            <ProductCard key={p.id} product={p} index={i} onAdd={onAdd} />
          ))}
        </div>

        <Reveal delay={200}>
          <p className="mt-10 text-center text-sm text-fog">
            Не нашли свою модель?{" "}
            <a
              href="tel:+74951203838"
              className="font-semibold text-ember underline decoration-ember/40 underline-offset-4 transition-colors hover:decoration-ember"
            >
              Позвоните
            </a>{" "}
            — привезём под заказ за 2–3 дня.
          </p>
        </Reveal>
      </div>
    </section>
  );
}
