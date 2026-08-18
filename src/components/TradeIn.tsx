import Marquee from "./Marquee";
import Reveal from "./Reveal";
import { IconArrow, IconSpark } from "./Icons";

const STEPS = [
  "Приносите любой телефон — даже с трещиной",
  "Оценка у витрины за 15 минут, сумма фиксируется",
  "Зачитываем сразу: платите только разницу",
];

export default function TradeIn() {
  return (
    <section
      id="tradein"
      className="relative overflow-hidden border-t border-line py-24 md:py-32"
    >
      {/* гигантская бегущая строка на фоне */}
      <div
        className="pointer-events-none absolute top-1/2 left-0 w-full -translate-y-1/2 opacity-[0.55] select-none"
        aria-hidden="true"
      >
        <Marquee
          items={["TRADE-IN", "TRADE-IN", "TRADE-IN"]}
          duration={26}
          itemClassName="font-display font-black uppercase text-[22vw] md:text-[13rem] leading-none text-panel"
          separator={<span className="mx-6 text-panel">✳</span>}
        />
      </div>

      <div className="relative mx-auto max-w-7xl px-5 md:px-8 grid lg:grid-cols-2 gap-14 lg:gap-10 items-center">
        <div>
          <Reveal>
            <div className="flex items-center gap-3 text-ember text-xs font-bold uppercase tracking-[0.3em]">
              <IconSpark className="w-3.5 h-3.5" />
              Программа обмена
            </div>
            <h2 className="mt-4 font-display font-black uppercase leading-[1.05] text-4xl md:text-6xl">
              <span className="mask-line">
                <span>Сдай старый.</span>
              </span>
              <span className="mask-line">
                <span style={{ transitionDelay: "120ms" }} className="text-ember">
                  Забери новый.
                </span>
              </span>
            </h2>
          </Reveal>

          <Reveal delay={150}>
            <p className="mt-6 max-w-md text-base md:text-lg text-fog leading-relaxed">
              Ваш нынешний телефон — это часть оплаты следующего. Работает с
              любыми брендами и любым состоянием.
            </p>
          </Reveal>

          <Reveal delay={250}>
            <ol className="mt-8 space-y-4">
              {STEPS.map((s, i) => (
                <li key={s} className="flex items-start gap-4">
                  <span className="mt-0.5 flex h-8 w-8 shrink-0 items-center justify-center rounded-full bg-ember font-display text-sm font-bold text-ink">
                    {i + 1}
                  </span>
                  <span className="text-snow/90 leading-relaxed pt-1">{s}</span>
                </li>
              ))}
            </ol>
          </Reveal>

          <Reveal delay={350}>
            <a
              href="#catalog"
              className="btn-primary group mt-10 inline-flex items-center gap-3 rounded-full bg-ember px-7 py-4 font-display font-bold text-sm uppercase tracking-wide text-ink transition-transform duration-300 hover:-translate-y-0.5"
            >
              Выбрать новый
              <IconArrow className="w-4 h-4 transition-transform duration-300 group-hover:translate-x-1.5" />
            </a>
          </Reveal>
        </div>

        <Reveal delay={200} y={48}>
          <div className="group relative" data-hover>
            {/* смещённая рамка */}
            <span
              className="absolute inset-0 translate-x-4 translate-y-4 rounded-xl border-2 border-ember/80 transition-transform duration-500 group-hover:translate-x-2 group-hover:translate-y-2"
              aria-hidden="true"
            />
            <div className="relative overflow-hidden rounded-xl border border-line">
              <img
                src="https://image.qwenlm.ai/generated-images/a011509f-571e-4a53-9319-53a0088c72e5/_result.png"
                alt="Обмен старого телефона на новый"
                loading="lazy"
                className="w-full h-auto transition-transform duration-700 ease-out group-hover:scale-[1.04]"
              />
              <div className="absolute inset-0 bg-gradient-to-t from-ink/70 via-transparent to-transparent" />
              <div className="absolute bottom-5 left-5 rotate-[-2.5deg] rounded-lg bg-ember px-4 py-3 font-display text-sm font-bold uppercase text-ink shadow-xl transition-transform duration-500 group-hover:rotate-0">
                До 60 000 ₽ за ваш старый
              </div>
            </div>
          </div>
        </Reveal>
      </div>
    </section>
  );
}
