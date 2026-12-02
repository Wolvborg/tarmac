import type { AircraftStatus } from '../../types/fleet'

const CARDS: { key: AircraftStatus; label: string; accent: string }[] = [
    { key: 'available', label: 'Available', accent: 'border-l-green-500' },
    { key: 'due-soon', label: 'Due within 7 days', accent: 'border-l-amber-500' },
    { key: 'in-maintenance', label: 'In maintenance', accent: 'border-l-sky-500' },
    { key: 'grounded', label: 'Grounded', accent: 'border-l-red-500' },
]

interface Props {
    counts: Record<AircraftStatus, number>
    active: string
    onSelect: (status: string) => void
}

export function SummaryCards({ counts, active, onSelect }: Props) {
    return (
        <ul className="grid grid-cols-2 gap-3 lg:grid-cols-4">
            {CARDS.map(({ key, label, accent }) => (
                <li key={key}>
                    <button
                        aria-pressed={active === key}
                        onClick={() => onSelect(active === key ? 'all' : key)}
                        className={`w-full rounded-lg border border-l-4 border-slate-200 bg-white p-4 text-left shadow-sm transition hover:shadow focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-sky-700 aria-pressed:ring-2 aria-pressed:ring-slate-900 ${accent}`}
                    >
                        <strong className="block text-2xl">{counts[key]}</strong>
                        <span className="text-sm text-slate-600">{label}</span>
                    </button>
                </li>
            ))}
        </ul>
    )
}