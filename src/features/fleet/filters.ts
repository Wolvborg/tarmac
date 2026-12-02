import type { Aircraft, AircraftStatus } from '../../types/fleet'

export type SortKey = 'inspection' | 'hours' | 'tail'

export interface Filters {
    q: string
    status: AircraftStatus | 'all'
    base: string
    sort: SortKey
}

const comparators: Record<SortKey, (a: Aircraft, b: Aircraft) => number> = {
    inspection: (a, b) => a.nextInspectionDue.localeCompare(b.nextInspectionDue), // ISO dates sort lexically
    hours: (a, b) => b.flightHours - a.flightHours,
    tail: (a, b) => a.tailNumber.localeCompare(b.tailNumber),
}

export function applyFilters(fleet: Aircraft[], f: Filters): Aircraft[] {
    const q = f.q.trim().toLowerCase()
    return fleet
        .filter(
            (a) =>
                (f.status === 'all' || a.status === f.status) &&
                (f.base === 'all' || a.base === f.base) &&
                (!q || a.tailNumber.toLowerCase().includes(q) || a.model.toLowerCase().includes(q)),
        )
        .sort(comparators[f.sort])
}

export function countByStatus(fleet: Aircraft[]) {
    return fleet.reduce<Record<AircraftStatus, number>>(
        (acc, a) => ({ ...acc, [a.status]: acc[a.status] + 1 }),
        { available: 0, 'due-soon': 0, 'in-maintenance': 0, grounded: 0 },
    )
}