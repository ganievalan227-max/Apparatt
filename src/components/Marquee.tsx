import type { CSSProperties, ReactNode } from "react";

type MarqueeProps = {
  items: string[];
  className?: string;
  itemClassName?: string;
  separator?: ReactNode;
  duration?: number;
};

export default function Marquee({
  items,
  className = "",
  itemClassName = "",
  separator,
  duration = 28,
}: MarqueeProps) {
  return (
    <div className={`marquee ${className}`}>
      <div
        className="marquee-track"
        style={{ "--marquee-dur": `${duration}s` } as CSSProperties}
      >
        {[0, 1].map((copy) => (
          <div key={copy} className="marquee-group" aria-hidden={copy === 1}>
            {items.map((item, i) => (
              <span key={i} className={`flex items-center ${itemClassName}`}>
                <span className="whitespace-nowrap">{item}</span>
                {separator && <span className="flex items-center">{separator}</span>}
              </span>
            ))}
          </div>
        ))}
      </div>
    </div>
  );
}
