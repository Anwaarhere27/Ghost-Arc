type CreateProjectProps = {
  title: string;
  isCreating: boolean;
  onTitleChange: (value: string) => void;
  onCreate: () => void;
};

export function CreateProject({
  title,
  isCreating,
  onTitleChange,
  onCreate,
}: CreateProjectProps) {
  return (
    <div className="border-b border-neutral-800 p-4">
      <label className="text-sm font-medium text-neutral-300">New Project</label>

      <div className="mt-2 flex gap-2">
        <input
          value={title}
          onChange={event => onTitleChange(event.target.value)}
          onKeyDown={event => {
            if (event.key === "Enter") onCreate();
          }}
          placeholder="E-commerce backend"
          className="min-w-0 flex-1 rounded-lg border border-neutral-700 bg-neutral-950 px-3 py-2 text-sm outline-none placeholder:text-neutral-600 focus:border-blue-500"
        />

        <button
          onClick={onCreate}
          disabled={isCreating || !title.trim()}
          className="rounded-lg bg-blue-600 px-3 py-2 text-sm font-medium hover:bg-blue-500 disabled:cursor-not-allowed disabled:opacity-50"
        >
          {isCreating ? "..." : "+"}
        </button>
      </div>
    </div>
  );
}