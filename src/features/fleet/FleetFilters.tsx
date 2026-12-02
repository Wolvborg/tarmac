import type { Filters } from './filters'

const field = 'rounded-md border border-slate-300 bg-white px-3 py-2 text-sm focus-visible:outline-2 focus-visible:outline-sky-700'

interface Props {
    filters: Filters
    bases: string[]
    onChange: (key: keyof Filters, value: string) => void
}

export function FleetFilters({ filters, bases, onChange }: Props) {
    return (
        <form role="search" onSubmit={(e) => e.preventDefault()} className="my-4 grid grid-cols-2 gap-3 md:grid-cols-4">
            <label className="col-span-2 grid gap-1 text-sm font-medium md:col-span-1">
                Search
                <input type="search" placeholder="Tail number or model" value={filters.q} onChange={(e) => onChange('q', e.target.value)} className={field} />
            </label>
            <label className="grid gap-1 text-sm font-medium">
                Status
                <select value={filters.status} onChange={(e) => onChange('status', e.target.value)} className={field}>
                    <option value="all">All</option>
                    <option value="available">Available</option>
                    <option value="due-soon">Due soon</option>
                    <option value="in-maintenance">In maintenance</option>
                    <option value="grounded">Grounded</option>
                </select>
            </label>
            <label className="grid gap-1 text-sm font-medium">
                Base
                <select value={filters.base} onChange={(e) => onChange('base', e.target.value)} className={field}>
                    <option value="all">All</option>
                    {bases.map((b) => <option key={b}>{b}</option>)}
                </select>
            </label>
            <label className="col-span-2 grid gap-1 text-sm font-medium md:col-span-1">
                Sort by
                <select value={filters.sort} onChange={(e) => onChange('sort', e.target.value)} className={field}>
                    <option value="inspection">Next inspection</option>
                    <option value="hours">Flight hours</option>
                    <option value="tail">Tail number</option>
                </select>
            </label>
        </form>
    )
}