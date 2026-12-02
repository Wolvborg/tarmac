import { useState } from 'react'
import type { AircraftDetail } from '../../types/fleet'
import { useGroundAircraft } from './mutations'

export function GroundAircraftForm({ aircraft }: { aircraft: AircraftDetail }) {
    const [reason, setReason] = useState('')
    const ground = useGroundAircraft(aircraft.id)

    if (aircraft.status === 'grounded') {
        return <p className="rounded bg-red-50 p-3 text-sm text-red-900">Grounded: {aircraft.groundedReason}</p>
    }

    return (
        <form
            onSubmit={(e) => {
                e.preventDefault()
                ground.mutate(reason.trim())
            }}
            className="space-y-2"
        >
            <label className="grid gap-1 text-sm font-medium">
                Reason for grounding
                <input
                    required
                    value={reason}
                    onChange={(e) => setReason(e.target.value)}
                    className="rounded-md border border-slate-300 px-3 py-2 font-normal focus-visible:outline-2 focus-visible:outline-sky-700"
                />
            </label>
            {ground.isError && <p role="alert" className="text-sm text-red-800">{ground.error.message}</p>}
            <button
                type="submit"
                disabled={ground.isPending || !reason.trim()}
                className="rounded-md bg-red-700 px-4 py-2 text-sm font-medium text-white hover:bg-red-800 disabled:opacity-50 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-red-700"
            >
                Ground aircraft
            </button>
        </form>
    )
}