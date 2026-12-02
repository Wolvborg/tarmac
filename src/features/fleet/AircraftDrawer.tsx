import { useEffect, useRef } from 'react'
import { useLocation, useNavigate, useParams } from 'react-router-dom'
import { useAircraft } from './useAircraft'
import { StatusBadge } from '../../components/StatusBadge'
import { ErrorState } from '../../components/ErrorState'
import { WorkItemList } from './WorkItemList'
import { GroundAircraftForm } from './GroundAircraftForm'
import { ReturnToServiceButton } from './ReturnToServiceButton'

export function AircraftDrawer() {
    const { id = '' } = useParams()
    const { search } = useLocation()
    const navigate = useNavigate()
    const dialogRef = useRef<HTMLDialogElement>(null)
    const { data, isPending, isError, error, refetch } = useAircraft(id)

    useEffect(() => {
        const dialog = dialogRef.current
        if (dialog && !dialog.open) dialog.showModal() // native focus trap, Esc to close, inert background
    }, [])

    return (
        <dialog
            ref={dialogRef}
            aria-labelledby="drawer-title"
            onClose={() => navigate({ pathname: '/', search })}
            onClick={(e) => e.target === e.currentTarget && dialogRef.current?.close()} // backdrop click
            className="m-0 ml-auto h-dvh max-h-none w-full max-w-md bg-white p-0 shadow-xl backdrop:bg-black/40"
        >
            <div className="h-full space-y-6 overflow-y-auto p-6">
                <header className="flex items-start justify-between gap-4">
                    <div>
                        <h2 id="drawer-title" className="text-xl font-semibold">{data ? data.tailNumber : 'Aircraft details'}</h2>
                        {data && <p className="text-sm text-slate-600">{data.model} · {data.base} · {data.flightHours.toLocaleString()} hrs</p>}
                    </div>
                    <button
                        onClick={() => dialogRef.current?.close()}
                        aria-label="Close details"
                        className="rounded-md px-2 py-1 text-xl leading-none hover:bg-slate-100 focus-visible:outline-2 focus-visible:outline-sky-700"
                    >
                        ×
                    </button>
                </header>

                {isPending && <p role="status" className="animate-pulse text-slate-600 motion-reduce:animate-none">Loading…</p>}
                {isError && <ErrorState message={error.message} onRetry={() => refetch()} />}

                {data && (
                    <>
                        <StatusBadge status={data.status} />
                        <WorkItemList aircraftId={data.id} items={data.workItems} />
                        <GroundAircraftForm aircraft={data} />
                        <ReturnToServiceButton aircraft={data} />
                    </>
                )}
            </div>
        </dialog>
    )
}