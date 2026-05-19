export default function BulkActionsBar({ selectedCount, onClearSelection }) {
  return (
    <div className="flex flex-wrap items-center justify-between gap-3 rounded-2xl border border-(--color-line) bg-(--color-surface) px-4 py-3 text-xs">
      <span className="text-(--color-muted)">{selectedCount} selected</span>
      <div className="flex flex-wrap gap-2">
        <button className="rounded-lg border border-(--color-line) px-3 py-2 text-xs font-semibold text-(--color-foreground)">
          Compare
        </button>
        <button className="rounded-lg border border-(--color-line) px-3 py-2 text-xs font-semibold text-(--color-foreground)">
          Export CSV
        </button>
        <button
          type="button"
          onClick={onClearSelection}
          className="rounded-lg border border-(--color-line) px-3 py-2 text-xs font-semibold text-(--color-foreground)"
        >
          Clear
        </button>
      </div>
    </div>
  );
}
