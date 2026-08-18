import Reveal from "./Reveal";
import { IconSpark, IconStar } from "./Icons";

type Review = {
  name: string;
  device: string;
  date: string;
  text: string;
  initials: string;
  tint: "ember" | "ice";
  rotate: string;
  offset: string;
};

const REVIEWS: Review[] = [
  {
    name: "Марина К.",
    device: "iPhone 17 Pro",
    date: "2 марта 2026",
    text: "Пришла за стеклом, а ушла с новым айфоном: оценили старый прямо при мне, зачли 38 тысяч, и через полчаса я уже настраивала новый. Магия.",
    initials: "МК",
    tint: "ember",
    rotate: "-rotate-2",
    offset: "lg:mt-0",
  },
  {
    name: "Дмитрий С.",
    device: "Galaxy S25 Ultra",
    date: "17 февраля 2026",
    text: "Брал в рассрочку — реально ноль переплат, договор без мелкого шрифта. Через неделю треснуло стекло у сына — поменяли по гарантии за день.",
    initials: "ДС",
    tint: "ice",
    rotate: "rotate-2",
    offset: "lg:mt-10",
  },
  {
    name: "Артём В.",
    device: "Nothing Phone (3)",
    date: "28 января 2026",
    text: "Единственный магазин в городе, где Nothing был в наличии, а не «под заказ 3 недели». Дали покрутить, сравнили с Pixel, не впаривали.",
    initials: "АВ",
    tint: "ember",
    rotate: "-rotate-1",
    offset: "lg:-mt-4",
  },
  {
    name: "Елена П.",
    device: "Xiaomi 15 Ultra",
    date: "9 января 2026",
    text: "Курьер привёз за 70 минут вечером 31 декабря. Серьёзно. Упаковали как подарок, ещё и кэшбэк на карту капнул. Теперь только сюда.",
    initials: "ЕП",
    tint: "ice",
    rotate: "rotate-3",
    offset: "lg:mt-8",
  },
];

export default function Reviews() {
  return (
    <section id="reviews" className="relative overflow-hidden border-t border-line py-24 md:py-32">
      <div
        className="absolute -top-20 right-[-10%] w-[45vw] h-[45vw] rounded-full bg-ice opacity-[0.06] blur-[110px]"
        aria-hidden="true"
      />
      <div className="relative mx-auto max-w-7xl px-5 md:px-8">
        <Reveal className="text-center">
          <div className="flex items-center justify-center gap-3 text-ember text-xs font-bold uppercase tracking-[0.3em]">
            <IconSpark className="w-3.5 h-3.5" />
            Отзывы
          </div>
          <h2 className="mt-4 font-display font-black uppercase leading-none text-4xl md:text-6xl">
            <span className="mask-line">
              <span>
                Из чата <span className="text-ember">покупателей</span>
              </span>
            </span>
          </h2>
          <p className="mx-auto mt-5 max-w-md text-fog">
            4.9 из 5 на картах — 2 300+ оценок. Вот пара свежих.
          </p>
        </Reveal>

        {/* разбросанные открытки */}
        <div className="mt-16 flex flex-wrap items-start justify-center gap-6 md:gap-8">
          {REVIEWS.map((r, i) => (
            <Reveal key={r.name} delay={i * 120} y={44} className={r.offset}>
              <figure
                data-hover
                className={`w-[300px] sm:w-[320px] rounded-xl border border-line bg-panel p-6 shadow-[0_18px_50px_-20px_rgba(0,0,0,0.8)] transition-all duration-500 hover:rotate-0 hover:-translate-y-2 hover:border-ember/60 ${r.rotate}`}
              >
                <div className="flex items-center gap-1 text-ember">
                  {Array.from({ length: 5 }).map((_, s) => (
                    <IconStar key={s} className="w-4 h-4" />
                  ))}
                </div>
                <blockquote className="mt-4 text-sm leading-relaxed text-snow/85">
                  «{r.text}»
                </blockquote>
                <figcaption className="mt-5 flex items-center gap-3 border-t border-line pt-4">
                  <span
                    className={`grid h-10 w-10 shrink-0 place-items-center rounded-full font-display text-xs font-bold text-ink ${
                      r.tint === "ember" ? "bg-ember" : "bg-ice"
                    }`}
                  >
                    {r.initials}
                  </span>
                  <span>
                    <span className="block text-sm font-semibold text-snow">{r.name}</span>
                    <span className="block text-xs text-fog">
                      купил(а) {r.device} · {r.date}
                    </span>
                  </span>
                </figcaption>
              </figure>
            </Reveal>
          ))}
        </div>
      </div>
    </section>
  );
}
