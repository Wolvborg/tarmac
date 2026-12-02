import type { AircraftDetail, AircraftStatus, Priority, WorkItem, WorkItemType } from '../types/fleet'

// Seeded RNG so the data is the same on every reload (stable demos and tests)
function mulberry32(seed: number) {
    return () => {
        seed |= 0
        seed = (seed + 0x6d2b79f5) | 0
        let t = Math.imul(seed ^ (seed >>> 15), 1 | seed)
        t = (t + Math.imul(t ^ (t >>> 7), 61 | t)) ^ t
        return ((t ^ (t >>> 14)) >>> 0) / 4294967296
    }
}

const rand = mulberry32(42)
const pick = <T,>(arr: readonly T[]): T => arr[Math.floor(rand() * arr.length)]
const int = (min: number, max: number) => Math.floor(rand() * (max - min + 1)) + min
const daysFromNow = (d: number) => new Date(Date.now() + d * 86_400_000).toISOString().slice(0, 10)

const MODELS = ['A320neo', 'A321', 'B737-800', 'ATR 72-600'] as const
const BASES = ['DEL', 'BOM', 'BLR', 'HYD'] as const
const ENGINEERS = ['R. Mehta', 'S. Iyer', 'A. Khan', 'P. Nair', 'L. Dsouza']
const ITEMS: Record<WorkItemType, string[]> = {
    'A-check': ['Routine A-check', 'Lubrication and filter service'],
    'C-check': ['Heavy C-check', 'Structural inspection'],
    defect: ['Hydraulic leak, left main gear', 'Cabin pressure fault', 'APU start failure', 'Cracked windshield seal'],
    'AD-compliance': ['AD 2026-14 fuel pump inspection', 'AD 2026-09 wing rib check'],
}
const PRIORITIES: Priority[] = ['low', 'medium', 'high', 'critical']

function makeWorkItems(aircraftId: string, status: AircraftStatus): WorkItem[] {
    const count = int(2, 5)
    return Array.from({ length: count }, (_, i) => {
        const type = pick(Object.keys(ITEMS) as WorkItemType[])
        const done = rand() < 0.4
        return {
            id: `${aircraftId}-w${i + 1}`,
            aircraftId,
            type,
            title: pick(ITEMS[type]),
            priority: status === 'grounded' && i === 0 ? 'critical' : pick(PRIORITIES),
            status: done ? 'completed' : rand() < 0.5 ? 'in-progress' : 'open',
            dueDate: daysFromNow(done ? -int(1, 30) : int(-3, 45)),
            assignee: pick(ENGINEERS),
        }
    })
}

function makeAircraft(i: number): AircraftDetail {
    const id = `ac-${String(i + 1).padStart(3, '0')}`
    const roll = rand()
    const status: AircraftStatus =
        roll < 0.5 ? 'available' : roll < 0.7 ? 'due-soon' : roll < 0.88 ? 'in-maintenance' : 'grounded'

    const nextInspectionDue =
        status === 'due-soon' ? daysFromNow(int(1, 7)) : status === 'grounded' ? daysFromNow(-int(1, 10)) : daysFromNow(int(10, 90))

    return {
        id,
        tailNumber: `VT-${String.fromCharCode(65 + int(0, 25))}${String.fromCharCode(65 + int(0, 25))}${String.fromCharCode(65 + int(0, 25))}`,
        model: pick(MODELS),
        base: pick(BASES),
        status,
        flightHours: int(4_000, 38_000),
        nextInspectionDue,
        groundedReason: status === 'grounded' ? 'Overdue inspection / open critical defect' : undefined,
        workItems: makeWorkItems(id, status),
    }
}

export const seedFleet = (): AircraftDetail[] => Array.from({ length: 25 }, (_, i) => makeAircraft(i))