import { useEffect, useRef, useState, type MouseEvent as ReactMouseEvent } from "react";
import Reveal, { useInView } from "./Reveal";
import { IconArrow, IconBolt } from "./Icons";

function Stat({
  value,
  suffix,
  label,
  started,
}: {
  value: number;
  suffix: string;
  label: string;
  started: boolean;
}) {
  const [n, setN] = useState(0);

  useEffect(() => {
    if (!started) return;
    let raf = 0;
    const t0 = performance.now();
    const dur = 1400;
    const tick = (t: number) => {
      const p = Math.min(1, (t - t0) / dur);
      const eased = 1 - Math.pow(1 - p, 3);
      setN(Math.round(value * eased));
      if (p < 1) raf = requestAnimationFrame(tick);
    };
    raf = requestAnimationFrame(tick);
    return () => cancelAnimationFrame(raf);
  }, [started, value]);

  return (
    <div>
      <div className="font-display font-bold text-2xl md:text-3xl text-snow">
        {n.toLocaleString("ru-RU")}
        <span className="text-ember">{suffix}</span>
      </div>
      <div className="text-xs md:text-sm text-fog mt-1">{label}</div>
    </div>
  );
}

const CHIPS = [
  { text: "Титановый корпус", cls: "top-[12%] -left-2 md:-left-10", delay: "0s" },
  { text: "A19 Pro", cls: "top-[38%] -right-2 md:-right-8", delay: "1.2s" },
  { text: "200 Мп · 3 камеры", cls: "bottom-[16%] -left-4 md:-left-14", delay: "2.2s" },
];

export default function Hero() {
  const [par, setPar] = useState({ x: 0, y: 0 });
  const sectionRef = useRef<HTMLElement>(null);
  const { ref: statsRef, inView: statsIn } = useInView<HTMLDivElement>(0.4);

  const onMove = (e: ReactMouseEvent) => {
    const el = sectionRef.current;
    if (!el) return;
    const r = el.getBoundingClientRect();
    setPar({
      x: ((e.clientX - r.left) / r.width - 0.5) * 2,
      y: ((e.clientY - r.top) / r.height - 0.5) * 2,
    });
  };

  return (
    <section
      id="top"
      ref={sectionRef}
      onMouseMove={onMove}
      className="relative min-h-screen flex items-center overflow-hidden pt-28 pb-14"
    >
      {/* фоновые слои */}
      <div className="absolute inset-0 bg-grid" aria-hidden="true" />
      <div
        className="absolute -top-40 right-[-10%] w-[55vw] h-[55vw] rounded-full opacity-[0.16] blur-[110px] bg-ember"
        aria-hidden="true"
      />
      <div
        className="absolute bottom-[-20%] left-[-15%] w-[45vw] h-[45vw] rounded-full opacity-[0.12] blur-[110px] bg-ice"
        aria-hidden="true"
      />

      <div className="relative mx-auto max-w-7xl px-5 md:px-8 w-full grid lg:grid-cols-[1.1fr_0.9fr] gap-12 lg:gap-6 items-center">
        {/* левая колонка */}
        <Reveal>
          <div className="inline-flex items-center gap-2.5 rounded-full border border-line bg-coal/80 px-4 py-2 text-xs md:text-sm text-fog">
            <span className="w-2 h-2 rounded-full bg-ember animate-pulse-dot" />
            Новый завоз — уже на витрине
          </div>
        </Reveal>

        <div className="mt-7">
          <h1 className="font-display font-black uppercase leading-[1.02] text-[13vw] sm:text-6xl lg:text-7xl xl:text-[5.4rem] tracking-tight">
            <Reveal delay={80}>
              <span className="mask-line">
                <span style={{ transitionDelay: "120ms" }}>Твой</span>
              </span>
            </Reveal>
            <Reveal delay={180}>
              <span className="mask-line">
                <span style={{ transitionDelay: "240ms" }}>новый</span>
              </span>
            </Reveal>
            <Reveal delay={280}>
              <span className="mask-line">
                <span style={{ transitionDelay: "360ms" }} className="text-ember">
                  аппарат<span className="animate-blink text-snow">_</span>
                </span>
              </span>
            </Reveal>
          </h1>
        </div>

        <Reveal delay={350}>
          <p className="mt-7 max-w-md text-base md:text-lg text-fog leading-relaxed">
            Флагманы и хиты — в наличии, а не «под заказ». Рассрочка без
            переплат, trade-in за 15 минут и гарантия, которая реально
            работает.
          </p>
        </Reveal>

        <Reveal delay={450}>
          <div className="mt-9 flex flex-wrap items-center gap-4">
            <a
              href="#catalog"
              className="btn-primary group inline-flex items-center gap-3 rounded-full bg-ember px-7 py-4 font-display font-bold text-sm uppercase tracking-wide text-ink transition-transform duration-300 hover:-translate-y-0.5"
            >
              Смотреть каталог
              <IconArrow className="w-4 h-4 transition-transform duration-300 group-hover:translate-x-1.5" />
            </a>
            <a
              href="#tradein"
              className="inline-flex items-center gap-3 rounded-full border border-line px-7 py-4 font-display font-bold text-sm uppercase tracking-wide text-snow hover:border-ember hover:text-ember transition-colors duration-300"
            >
              Оценить trade-in
            </a>
          </div>
        </Reveal>

        <Reveal delay={550}>
          <div
            ref={statsRef}
            className="mt-14 grid grid-cols-3 gap-6 border-t border-line pt-8 max-w-lg"
          >
            <Stat value={13} suffix=" лет" label="на рынке техники" started={statsIn} />
            <Stat value={48000} suffix="+" label="довольных клиентов" started={statsIn} />
            <Stat value={97} suffix="%" label="рекомендуют нас" started={statsIn} />
          </div>
        </Reveal>

        {/* правая колонка — телефон */}
        <div className="relative flex justify-center lg:justify-end lg:pr-10 order-first lg:order-none">
          <div
            className="relative transition-transform duration-300 ease-out"
            style={{ transform: `translate(${par.x * 14}px, ${par.y * 10}px)` }}
          >
            {/* ореол */}
            <div
              className="absolute inset-8 rounded-full bg-ember/20 blur-[90px]"
              aria-hidden="true"
            />
            {/* пунктирное кольцо */}
            <svg
              viewBox="0 0 400 400"
              className="absolute -inset-8 md:-inset-14 w-[calc(100%+4rem)] md:w-[calc(100%+7rem)] h-auto animate-spin-slow opacity-50"
              aria-hidden="true"
            >
              <circle
                cx="200"
                cy="200"
                r="192"
                fill="none"
                stroke="#3a4661"
                strokeWidth="1.5"
                strokeDasharray="4 14"
              />
            </svg>

            <Reveal delay={200} y={46}>
              <div className="animate-floaty">
                <img
                  src="https://image.qwenlm.ai/generated-images/2b2a75f6-ff03-46d4-9403-ba6d5cbae552/_result.png"
                  alt="Флагманский смартфон — вид сзади"
                  className="relative w-[72vw] max-w-[300px] sm:max-w-[380px] lg:max-w-[440px] h-auto drop-shadow-[0_40px_60px_rgba(0,0,0,0.55)]"
                />
              </div>
            </Reveal>

            {/* вращающийся штамп */}
            <div className="absolute -top-4 -left-4 md:top-2 md:-left-20 w-28 h-28 md:w-36 md:h-36">
              <svg viewBox="0 0 120 120" className="w-full h-full animate-spin-slow">
                <defs>
                  <path
                    id="badge-circle"
                    d="M60,60 m-46,0 a46,46 0 1,1 92,0 a46,46 0 1,1 -92,0"
                  />
                </defs>
                <text
                  fill="#93a0b8"
                  fontSize="10"
                  letterSpacing="2.6"
                  fontFamily="Unbounded, sans-serif"
                >
                  <textPath href="#badge-circle">
                    ГАРАНТИЯ 2 ГОДА · РАССРОЧКА 0% · TRADE-IN ·
                  </textPath>
                </text>
              </svg>
              <span className="absolute inset-0 flex items-center justify-center text-ember">
                <IconBolt className="w-6 h-6" />
              </span>
            </div>

            {/* плавающие чипы */}
            {CHIPS.map((c, i) => (
              <div
                key={c.text}
                className={`absolute ${c.cls}`}
                style={{
                  transform: `translate(${par.x * -(16 + i * 6)}px, ${par.y * -(12 + i * 5)}px)`,
                  transition: "transform .3s ease-out",
                }}
              >
                <div
                  className="animate-floaty rounded-full border border-line bg-ink/85 backdrop-blur px-4 py-2 text-xs md:text-sm font-semibold text-snow shadow-lg"
                  style={{ animationDelay: c.delay }}
                >
                  {c.text}
                </div>
              </div>
            ))}
          </div>
        </div>
      </div>

      {/* скролл-подсказка */}
      <div className="absolute bottom-6 left-1/2 -translate-x-1/2 flex flex-col items-center gap-2 text-fog text-[11px] uppercase tracking-[0.25em]">
        листай
        <span className="w-px h-8 bg-gradient-to-b from-ember to-transparent animate-pulse" />
      </div>
    </section>
  );
}
