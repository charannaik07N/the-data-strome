export default function LoadingState({ message }) {
  return (
    <div className="rounded-3xl border border-(--color-line) bg-(--color-surface) p-10 text-center text-sm text-(--color-muted)">
      {message}
    </div>
  );
}
