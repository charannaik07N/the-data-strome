export default function ErrorState({ title, message, onRetry }) {
  return (
    <div className="rounded-3xl border border-(--color-line) bg-(--color-surface) p-8 text-sm text-(--color-muted)">
      <p className="text-base font-semibold text-(--color-foreground)">
        {title}
      </p>
      <p className="mt-2">{message}</p>
      <button
        type="button"
        onClick={onRetry}
        className="mt-4 rounded-full border border-(--color-line) px-4 py-2 text-xs font-semibold uppercase tracking-[0.2em] text-(--color-foreground) hover:border-(--color-accent)"
      >
        Retry
      </button>
    </div>
  );
}
