import { useEffect, useState } from "react";

const KEY = "cookie-consent";

export default function CookieBanner({ message, acceptLabel }: {
  message: string;
  acceptLabel: string;
}) {
  const [visible, setVisible] = useState(false);

  useEffect(() => {
    try {
      if (localStorage.getItem(KEY) !== "accepted") setVisible(true);
    } catch { /* ignore */ }
  }, []);

  if (!visible) return null;

  const accept = () => {
    try { localStorage.setItem(KEY, "accepted"); } catch { /* ignore */ }
    setVisible(false);
  };

  return (
    <div className="fixed inset-x-0 bottom-0 z-[60] border-t border-[var(--c-line)] bg-[var(--c-surface)]/95 px-6 py-4 backdrop-blur">
      <div className="mx-auto flex max-w-6xl flex-wrap items-center justify-between gap-4">
        <p className="max-w-3xl text-xs text-[var(--c-ink-muted)] md:text-sm">{message}</p>
        <button
          type="button"
          onClick={accept}
          className="rounded-full bg-[var(--c-accent)] px-5 py-2 text-sm font-semibold text-[var(--c-bg)] transition-transform hover:-translate-y-0.5"
        >
          {acceptLabel}
        </button>
      </div>
    </div>
  );
}
