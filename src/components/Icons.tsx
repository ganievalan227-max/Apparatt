type IconProps = { className?: string };

const base = "w-5 h-5";

export function IconCart({ className = base }: IconProps) {
  return (
    <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round" className={className}>
      <path d="M3 4h2.2l2.4 12.2a1 1 0 0 0 1 .8h9.6a1 1 0 0 0 1-.78L21 8H6" />
      <circle cx="9.6" cy="20.4" r="1.5" />
      <circle cx="17.4" cy="20.4" r="1.5" />
    </svg>
  );
}

export function IconShield({ className = base }: IconProps) {
  return (
    <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round" className={className}>
      <path d="M12 3l7 2.8v5.7c0 4.5-3 7.8-7 9.5-4-1.7-7-5-7-9.5V5.8L12 3z" />
      <path d="M9 12l2.2 2.2L15.5 10" />
    </svg>
  );
}

export function IconPercent({ className = base }: IconProps) {
  return (
    <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" className={className}>
      <line x1="19" y1="5" x2="5" y2="19" />
      <circle cx="7.5" cy="7.5" r="2.6" />
      <circle cx="16.5" cy="16.5" r="2.6" />
    </svg>
  );
}

export function IconTruck({ className = base }: IconProps) {
  return (
    <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round" className={className}>
      <path d="M2 6.5h12.5V17H2z" />
      <path d="M14.5 10h3.8l3.2 3.2V17h-7" />
      <circle cx="6.8" cy="18.6" r="1.9" />
      <circle cx="17.6" cy="18.6" r="1.9" />
    </svg>
  );
}

export function IconSwap({ className = base }: IconProps) {
  return (
    <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round" className={className}>
      <path d="M4 8.5h14l-3.2-3.2" />
      <path d="M20 15.5H6l3.2 3.2" />
    </svg>
  );
}

export function IconStar({ className = "w-4 h-4" }: IconProps) {
  return (
    <svg viewBox="0 0 24 24" className={className}>
      <path
        d="M12 2.8l2.8 5.8 6.4.9-4.6 4.5 1.1 6.4L12 17.4l-5.7 3 1.1-6.4L2.8 9.5l6.4-.9L12 2.8z"
        fill="currentColor"
      />
    </svg>
  );
}

export function IconArrow({ className = base }: IconProps) {
  return (
    <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" className={className}>
      <path d="M4 12h15" />
      <path d="M13 6l6 6-6 6" />
    </svg>
  );
}

export function IconPhone({ className = base }: IconProps) {
  return (
    <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round" className={className}>
      <path d="M5 3.8h3.8L10.3 8 8.2 9.8a13.4 13.4 0 0 0 6 6l1.8-2.1 4.2 1.5V19a2 2 0 0 1-2.2 2A17.3 17.3 0 0 1 3 6a2 2 0 0 1 2-2.2z" />
    </svg>
  );
}

export function IconBolt({ className = base }: IconProps) {
  return (
    <svg viewBox="0 0 24 24" fill="currentColor" className={className}>
      <path d="M13 2L4.5 13.5h5.6L9 22l10.5-12.5h-6L13 2z" />
    </svg>
  );
}

export function IconSpark({ className = "w-3 h-3" }: IconProps) {
  return (
    <svg viewBox="0 0 24 24" fill="currentColor" className={className}>
      <path d="M12 1l2.6 8.4L23 12l-8.4 2.6L12 23l-2.6-8.4L1 12l8.4-2.6L12 1z" />
    </svg>
  );
}

export function IconTg({ className = base }: IconProps) {
  return (
    <svg viewBox="0 0 24 24" fill="currentColor" className={className}>
      <path d="M21.6 4.1L2.9 11.3c-.9.35-.85 1.62.07 1.9l4.7 1.47 1.8 5.5c.28.86 1.37 1.05 1.93.34l2.2-2.8 4.3 3.16c.72.53 1.75.13 1.92-.74l2.4-14.1c.17-1-.78-1.72-1.72-1.36zM9.4 14.2l8.1-7.2c.3-.27.63.13.38.4l-6.6 6.9-.25 3-1.63-3.1z" />
    </svg>
  );
}

export function IconWa({ className = base }: IconProps) {
  return (
    <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round" className={className}>
      <path d="M12 3.5a8.5 8.5 0 0 0-7.3 12.8L3.5 20.5l4.3-1.1A8.5 8.5 0 1 0 12 3.5z" />
      <path d="M8.8 8.6c-.4 1.9 2.7 6 5.9 6.3.9 0 1.7-.6 1.6-1.4l-1.8-.9-.9.7c-1-.4-2-1.4-2.4-2.4l.7-.9-.9-1.8c-.8-.2-1.7.5-2.2.4z" />
    </svg>
  );
}

export function IconYt({ className = base }: IconProps) {
  return (
    <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinejoin="round" className={className}>
      <rect x="2.5" y="5.5" width="19" height="13" rx="3.5" />
      <path d="M10 9.2l5 2.8-5 2.8V9.2z" fill="currentColor" stroke="none" />
    </svg>
  );
}
