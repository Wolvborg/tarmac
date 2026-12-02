import type { AircraftDetail } from '../../types/fleet'
import { useReturnToService } from './mutations'

export function ReturnToServiceButton({ aircraft }: { aircraft: AircraftDetail }) {
    const returnToService = useReturnToService(aircraft.id)

    if (aircraft.status !== 'grounded' && aircraft.status !== 'in-maintenance') return null

    const blockers = aircraft.workItems.filter((w) => w.status !== 'completed' && w.priority === 'critical')
    const blocked = blockers.length > 0

    return (
        <div className="space-y-2">
            {blocked && (
                <p id="rts-blocked" className="text-sm text-amber-900">
                    Complete {blockers.length} open critical work item{blockers.length > 1 ? 's' : ''} before returning to service.
                </p>
            )}
            {returnToService.isError && (
                <p role="alert" className="text-sm text-red-800">{returnToService.error.message}</p>
            )}
            <button
                onClick={() => returnToService.mutate()}
                disabled={blocked || returnToService.isPending}
                aria-describedby={blocked ? 'rts-blocked' : undefined}
                className="rounded-md bg-green-700 px-4 py-2 text-sm font-medium text-white hover:bg-green-800 disabled:opacity-50 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-green-700"
            >
                Return to service
            </button>
        </div>
    )
}