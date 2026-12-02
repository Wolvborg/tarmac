import type { WorkItem } from '../../types/fleet'
import { useCompleteWorkItem } from './mutations'
import { formatDate } from '../../lib/format'

const PRIORITY_STYLES: Record<WorkItem['priority'], string> = {
    low: 'bg-slate-100 text-slate-800',
    medium: 'bg-sky-100 text-sky-900',
    high: 'bg-amber-100 text-amber-900',
    critical: 'bg-red-100 text-red-900',
}

export function WorkItemList({ aircraftId, items }: { aircraftId: string; items: WorkItem[] }) {
    const complete = useCompleteWorkItem(aircraftId)

    return (
        <section aria-labelledby="work-items-heading">
            <h3 id="work-items-heading" className="mb-2 font-semibold">Work items</h3>
            {complete.isError && (
                <p role="alert" className="mb-2 rounded bg-red-50 p-2 text-sm text-red-900">{complete.error.message}</p>
            )}
            <ul className="divide-y divide-slate-200 rounded-lg border border-slate-200">
                {items.map((w) => (
                    <li key={w.id} className="flex items-start justify-between gap-3 p-3">
                        <div className="space-y-1">
                            <p className="text-sm font-medium">{w.title}</p>
                            <p className="text-xs text-slate-600">{w.type} · Due {formatDate(w.dueDate)} · {w.assignee}</p>
                            <span className={`inline-block rounded-full px-2 py-0.5 text-xs font-medium ${PRIORITY_STYLES[w.priority]}`}>
                                {w.priority}
                            </span>
                        </div>
                        {w.status === 'completed' ? (
                            <span className="text-sm text-green-800">Completed</span>
                        ) : (
                            <button
                                onClick={() => complete.mutate(w.id)}
                                aria-label={`Mark "${w.title}" complete`}
                                className="shrink-0 rounded-md border border-slate-300 px-3 py-1.5 text-sm hover:bg-slate-100 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-sky-700"
                            >
                                Mark complete
                            </button>
                        )}
                    </li>
                ))}
            </ul>
        </section>
    )
}