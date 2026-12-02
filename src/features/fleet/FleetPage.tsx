import { useMemo } from 'react'
import { Outlet } from 'react-router-dom'
import { useFleet } from './useFleet'
import { useFleetFilters } from './useFleetFilters'
import { applyFilters, countByStatus } from './filters'
import { SummaryCards } from './SummaryCards'
import { FleetFilters } from './FleetFilters'
import { FleetTable } from './FleetTable'
import { TableSkeleton } from '../../components/TableSkeleton'
import { ErrorState } from '../../components/ErrorState'
import { EmptyState } from '../../components/EmptyState'

export function FleetPage() {
    const { data, isPending, isError, error, refetch } = useFleet()
    const { filters, setFilter, reset } = useFleetFilters()

    const visible = useMemo(() => (data ? applyFilters(data, filters) : []), [data, filters])
    const counts = useMemo(() => (data ? countByStatus(data) : null), [data])
    const bases = useMemo(() => [...new Set(data?.map((a) => a.base))].sort(), [data])

    return (
        <main className="mx-auto max-w-6xl px-4 py-6">
            <h1 className="mb-4 text-2xl font-semibold">Tarmac</h1>

            {isPending && <TableSkeleton />}
            {isError && <ErrorState message={error.message} onRetry={() => refetch()} />}

            {data && counts && (
                <>
                    <SummaryCards counts={counts} active={filters.status} onSelect={(s) => setFilter('status', s)} />
                    <FleetFilters filters={filters} bases={bases} onChange={setFilter} />
                    <p role="status" className="mb-2 text-sm text-slate-600">{visible.length} of {data.length} aircraft</p>
                    {visible.length === 0 ? (
                        <EmptyState title="No aircraft match these filters." action={{ label: 'Clear filters', onClick: reset }} />
                    ) : (
                        <FleetTable aircraft={visible} />
                    )}
                </>
            )}

            <Outlet />
        </main>
    )
}