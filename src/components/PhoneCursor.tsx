import { useEffect, useRef } from "react";

/**
 * Кастомный курсор в виде iPhone 17 Pro (вид сзади:
 * корпус + горизонтальное плато камер на всю ширину).
 * Следует за мышью с инерцией, наклоняется по скорости,
 * «вспыхивает» над интерактивными элементами.
 */
export default function PhoneCursor() {
  const rootRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const fine = window.matchMedia("(pointer: fine)").matches;
    const calm = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    if (!fine || calm) return;

    const root = rootRef.current;
    if (!root) return;

    document.documentElement.classList.add("no-native-cursor");

    let tx = -100;
    let ty = -100;
    let x = -100;
    let y = -100;
    let rot = 0;
    let scale = 1;
    let hot = false;
    let down = false;
    let seen = false;
    let raf = 0;

    const onMove = (e: MouseEvent) => {
      tx = e.clientX;
      ty = e.clientY;
      if (!seen) {
        seen = true;
        x = tx;
        y = ty;
        root.style.opacity = "1";
      }
      const el = e.target as HTMLElement | null;
      hot = !!(
        el &&
        el.closest &&
        el.closest("a, button, [data-hover], input, select, textarea, label, summary")
      );
    };

    const onDown = () => {
      down = true;
    };
    const onUp = () => {
      down = false;
    };
    const onLeave = () => {
      root.style.opacity = "0";
      seen = false;
    };
    const onEnter = () => {
      if (seen) root.style.opacity = "1";
    };

    const loop = () => {
      const px = x;
      x += (tx - x) * 0.18;
      y += (ty - y) * 0.18;
      const vx = x - px;
      const targetRot = hot ? -14 : Math.max(-22, Math.min(22, vx * 1.7));
      rot += (targetRot - rot) * 0.14;
      const targetScale = down ? 0.8 : hot ? 1.55 : 1;
      scale += (targetScale - scale) * 0.16;

      root.setAttribute("data-hot", hot ? "1" : "0");
      root.style.transform = `translate3d(${x}px, ${y}px, 0) rotate(${rot}deg) scale(${scale})`;
      raf = requestAnimationFrame(loop);
    };

    window.addEventListener("mousemove", onMove, { passive: true });
    window.addEventListener("mousedown", onDown);
    window.addEventListener("mouseup", onUp);
    document.documentElement.addEventListener("mouseleave", onLeave);
    document.documentElement.addEventListener("mouseenter", onEnter);
    raf = requestAnimationFrame(loop);

    return () => {
      document.documentElement.classList.remove("no-native-cursor");
      window.removeEventListener("mousemove", onMove);
      window.removeEventListener("mousedown", onDown);
      window.removeEventListener("mouseup", onUp);
      document.documentElement.removeEventListener("mouseleave", onLeave);
      document.documentElement.removeEventListener("mouseenter", onEnter);
      cancelAnimationFrame(raf);
    };
  }, []);

  return (
    <div ref={rootRef} className="phone-cursor" aria-hidden="true">
      <div className="phone-cursor-inner">
        <span className="phone-cursor-ring" />
        {/* iPhone 17 Pro, вид сзади */}
        <svg width="26" height="52" viewBox="0 0 26 52" fill="none">
          {/* кнопки */}
          <rect x="24.4" y="15" width="1.6" height="7" rx="0.8" fill="#8b98b0" />
          <rect x="24.4" y="25" width="1.6" height="5" rx="0.8" fill="#8b98b0" />
          {/* корпус */}
          <rect
            x="1"
            y="1"
            width="24"
            height="50"
            rx="7.5"
            fill="#e9eef7"
            stroke="#9facc4"
            strokeWidth="1.4"
          />
          {/* плато камер на всю ширину */}
          <rect x="3.2" y="3.4" width="19.6" height="12" rx="5" fill="#1c2330" />
          <circle cx="8" cy="9.4" r="2.9" fill="#0b0f16" stroke="#414c61" strokeWidth="1.1" />
          <circle cx="13" cy="9.4" r="2.9" fill="#0b0f16" stroke="#414c61" strokeWidth="1.1" />
          <circle cx="18" cy="9.4" r="2.9" fill="#0b0f16" stroke="#414c61" strokeWidth="1.1" />
          <circle cx="8" cy="9.4" r="1" fill="#2e5a78" />
          <circle cx="13" cy="9.4" r="1" fill="#2e5a78" />
          <circle cx="18" cy="9.4" r="1" fill="#2e5a78" />
          {/* вспышка */}
          <circle cx="20.6" cy="5.6" r="0.9" fill="#ffd9b0" />
          {/* логотип-яблочко (упрощённо — искра) */}
          <path
            d="M13 31.5l1.1 2.9 2.9 1.1-2.9 1.1-1.1 2.9-1.1-2.9-2.9-1.1 2.9-1.1 1.1-2.9z"
            fill="#b9c3d6"
          />
        </svg>
      </div>
    </div>
  );
}
