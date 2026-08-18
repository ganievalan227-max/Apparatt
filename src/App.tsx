import { useRef, useState } from "react";
import PhoneCursor from "./components/PhoneCursor";
import Header from "./components/Header";
import Hero from "./components/Hero";
import Marquee from "./components/Marquee";
import Catalog from "./components/Catalog";
import Benefits from "./components/Benefits";
import TradeIn from "./components/TradeIn";
import Reviews from "./components/Reviews";
import Footer from "./components/Footer";
import Toast, { type ToastData } from "./components/Toast";
import { IconSpark } from "./components/Icons";

const BRAND_TAPE = [
  "Apple",
  "Samsung",
  "Xiaomi",
  "Google",
  "OnePlus",
  "Nothing",
  "Honor",
  "Realme",
];

export default function App() {
  const [cartCount, setCartCount] = useState(0);
  const [toast, setToast] = useState<ToastData | null>(null);
  const timer = useRef<ReturnType<typeof setTimeout> | null>(null);

  const addToCart = (name: string) => {
    setCartCount((c) => c + 1);
    setToast({ id: Date.now(), text: name });
    if (timer.current) clearTimeout(timer.current);
    timer.current = setTimeout(() => setToast(null), 2600);
  };

  return (
    <div className="relative min-h-screen bg-ink font-body text-snow">
      <div className="noise" aria-hidden="true" />
      <PhoneCursor />
      <Header cartCount={cartCount} />

      <main>
        <Hero />

        {/* брендовая лента */}
        <div className="relative border-y border-ember/40 bg-ember py-3.5 text-ink">
          <Marquee
            items={BRAND_TAPE}
            duration={22}
            itemClassName="font-display font-bold uppercase text-sm md:text-base tracking-wide"
            separator={<IconSpark className="mx-5 w-3.5 h-3.5 text-ink/80" />}
          />
        </div>

        <Catalog onAdd={addToCart} />
        <Benefits />
        <TradeIn />
        <Reviews />
      </main>

      <Footer />
      <Toast toast={toast} />
    </div>
  );
}
