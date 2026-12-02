export function EmptyState({ title, action }: { title: string; action?: { label: string; onClick: () => void } }) {
    return (
        <div className="my-6 rounded-lg border border-dashed border-slate-300 p-10 text-center text-slate-600">
            <p className="mb-3">{title}</p>
            {action && (
                <button onClick={action.onClick} className="rounded-md border border-slate-300 px-4 py-2 text-sm font-medium hover:bg-slate-100 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-sky-700">
                    {action.label}
                </button>
            )}
        </div>
    )
}