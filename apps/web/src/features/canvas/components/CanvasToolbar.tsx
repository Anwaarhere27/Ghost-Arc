type CanvasToolbarProps = {
  onUndo: () => void;
  onRedo: () => void;
  onFitView: () => void;
  onExportPng: () => void;
};

export function CanvasToolbar({
  onUndo,
  onRedo,
  onFitView,
  onExportPng,
}: CanvasToolbarProps) {
  return (
    <div className="absolute left-1/2 top-4 z-20 flex -translate-x-1/2 items-center gap-2 rounded-xl border border-neutral-800 bg-neutral-900/95 px-3 py-2 text-white shadow-xl backdrop-blur">
      <button onClick={onUndo} className="rounded-lg border border-neutral-700 px-3 py-1.5 text-sm hover:bg-neutral-800">
        Undo
      </button>

      <button onClick={onRedo} className="rounded-lg border border-neutral-700 px-3 py-1.5 text-sm hover:bg-neutral-800">
        Redo
      </button>

      <div className="h-6 w-px bg-neutral-700" />

      <button onClick={onFitView} className="rounded-lg border border-neutral-700 px-3 py-1.5 text-sm hover:bg-neutral-800">
        Fit View
      </button>

      <button onClick={onExportPng} className="rounded-lg border border-blue-700 bg-blue-600 px-3 py-1.5 text-sm hover:bg-blue-500">
        Export PNG
      </button>
    </div>
  );
}