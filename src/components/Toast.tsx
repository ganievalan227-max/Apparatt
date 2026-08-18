import { IconCart } from "./Icons";

export type ToastData = { id: number; text: string };

export default function Toast({ toast }: { toast: ToastData | null }) {
  if (!toast) return null;

  return (
    <div
      key={toast.id}
      className="fixed bottom-6 left-5 md:left-8 z-[80] animate-toast-in"
      role="status"
      aria-live="polite"
    >
      <div className="flex items-center gap-3.5 rounded-xl border border-ember/50 bg-panel px-5 py-4 shadow-[0_24px_70px_-18px_rgba(255,106,43,0.4)]">
        <span className="grid h-10 w-10 shrink-0 place-items-center rounded-full bg-ember text-ink">
          <IconCart className="w-5 h-5" />
        </span>
        <span>
          <span className="block text-[11px] uppercase tracking-[0.2em] text-fog">
            Добавлено в корзину
          </span>
          <span className="block font-display text-sm font-bold text-snow">
            {toast.text}
          </span>
        </span>
      </div>
    </div>
  );
}
