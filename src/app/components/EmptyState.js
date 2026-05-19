export default function EmptyState({ title, description }) {
  return (
    <div className="rounded-3xl border border-(--color-line) bg-(--color-surface) p-10 text-center text-sm text-(--color-muted)">
      <p className="text-base font-semibold text-(--color-foreground)">
        {title}
      </p>
      <p className="mt-2">{description}</p>
    </div>
  );
}
