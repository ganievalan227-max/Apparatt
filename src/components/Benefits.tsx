import type { ReactNode } from "react";
import Reveal from "./Reveal";
import {
  IconArrow,
  IconPercent,
  IconShield,
  IconSpark,
  IconSwap,
  IconTruck,
} from "./Icons";

type Benefit = {
  num: string;
  title: string;
  text: string;
  icon: ReactNode;
};

const BENEFITS: Benefit[] = [
  {
    num: "01",
    title: "Честный trade-in",
    text: "Оцениваем ваш телефон при вас за 15 минут и сразу зачитываем сумму в цену нового. Без «понижающих коэффициентов» задним числом.",
    icon: <IconSwap className="w-6 h-6" />,
  },
  {
    num: "02",
    title: "Рассрочка 0-0-12",
    text: "Без первоначального взноса и переплат. Одобрение за 5 минут прямо у витрины — нужен только паспорт.",
    icon: <IconPercent className="w-6 h-6" />,
  },
  {
    num: "03",
    title: "Гарантия 2 года",
    text: "Официальная гарантия плюс наш собственный сервисный центр. Починим или заменим — без споров и экспертиз по месяцу.",
    icon: <IconShield className="w-6 h-6" />,
  },
  {
    num: "04",
    title: "Доставка за 90 минут",
    text: "Курьером по городу в день заказа. Или заберите сами — витрина в центре, бронируем аппарат на 3 дня.",
    icon: <IconTruck className="w-6 h-6" />,
  },
];

export default function Benefits() {
  return (
    <section id="benefits" className="relative py-24 md:py-32 border-t border-line">
      <div className="mx-auto max-w-7xl px-5 md:px-8">
        <Reveal>
          <div className="flex items-center gap-3 text-ember text-xs font-bold uppercase tracking-[0.3em]">
            <IconSpark className="w-3.5 h-3.5" />
            Сервис
          </div>
          <h2 className="mt-4 max-w-2xl font-display font-black uppercase leading-[1.05] text-4xl md:text-6xl">
            <span className="mask-line">
              <span>Почему к нам</span>
            </span>
            <span className="mask-line">
              <span style={{ transitionDelay: "120ms" }}>
                <span className="text-ember">возвращаются</span>
              </span>
            </span>
          </h2>
        </Reveal>

        <div className="mt-14 border-t border-line">
          {BENEFITS.map((b, i) => (
            <Reveal key={b.num} delay={i * 90} y={36}>
              <div
                data-hover
                className="group relative grid grid-cols-[auto_1fr] md:grid-cols-[90px_64px_1fr_auto] items-center gap-5 md:gap-8 overflow-hidden border-b border-line py-8 md:py-10 transition-colors duration-500"
              >
                {/* выезжающая подложка */}
                <span
                  className="absolute inset-0 -translate-x-full bg-panel transition-transform duration-500 ease-out group-hover:translate-x-0"
                  aria-hidden="true"
                />

                <span className="num-ghost relative font-display text-3xl md:text-5xl font-black">
                  {b.num}
                </span>

                <span className="relative hidden md:grid w-14 h-14 place-items-center rounded-lg border border-line text-ember transition-all duration-500 group-hover:rotate-6 group-hover:border-ember group-hover:bg-ember group-hover:text-ink">
                  {b.icon}
                </span>

                <span className="relative">
                  <span className="block font-display text-xl md:text-2xl font-bold text-snow transition-colors duration-300 group-hover:text-ember">
                    {b.title}
                  </span>
                  <span className="mt-2 block max-w-2xl text-sm md:text-base text-fog leading-relaxed">
                    {b.text}
                  </span>
                </span>

                <span className="relative hidden md:flex text-ember opacity-0 -translate-x-4 transition-all duration-500 group-hover:opacity-100 group-hover:translate-x-0">
                  <IconArrow className="w-7 h-7" />
                </span>
              </div>
            </Reveal>
          ))}
        </div>
      </div>
    </section>
  );
}
