import type { AircraftStatus } from '../types/fleet'

const STYLES: Record<AircraftStatus, { label: string; classes: string }> = {
    available: { label: 'Available', classes: 'bg-green-100 text-green-900' },
    'due-soon': { label: 'Due soon', classes: 'bg-amber-100 text-amber-900' },
    'in-maintenance': { label: 'In maintenance', classes: 'bg-sky-100 text-sky-900' },
    grounded: { label: 'Grounded', classes: 'bg-red-100 text-red-900' },
}

export function StatusBadge({ status }: { status: AircraftStatus }) {
    const { label, classes } = STYLES[status]
    return <span className={`inline-block rounded-full px-2.5 py-0.5 text-xs font-medium ${classes}`}>{label}</span>
}