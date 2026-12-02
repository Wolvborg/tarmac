import { useMutation, useQueryClient } from '@tanstack/react-query'
import { completeWorkItem, groundAircraft, returnToService } from '../../api/fleet-api'
import type { Aircraft, AircraftDetail } from '../../types/fleet'
import { fleetKeys } from './useFleet'

export function useCompleteWorkItem(aircraftId: string) {
    const qc = useQueryClient()
    const key = fleetKeys.detail(aircraftId)

    return useMutation({
        mutationFn: (workItemId: string) => completeWorkItem(aircraftId, workItemId),
        onMutate: async (workItemId) => {
            await qc.cancelQueries({ queryKey: key })
            const previous = qc.getQueryData<AircraftDetail>(key)
            qc.setQueryData<AircraftDetail>(key, (old) =>
                old && {
                    ...old,
                    workItems: old.workItems.map((w) => (w.id === workItemId ? { ...w, status: 'completed' } : w)),
                },
            )
            return { previous }
        },
        onError: (_err, _id, ctx) => {
            if (ctx?.previous) qc.setQueryData(key, ctx.previous) // rollback
        },
        onSettled: () => qc.invalidateQueries({ queryKey: key }),
    })
}

function useAircraftStatusMutation<TVars>(
    aircraftId: string,
    mutationFn: (vars: TVars) => Promise<Aircraft>,
    toPatch: (vars: TVars) => Partial<Aircraft>,
) {
    const qc = useQueryClient()
    const detailKey = fleetKeys.detail(aircraftId)

    return useMutation({
        mutationFn,
        onMutate: async (vars: TVars) => {
            await qc.cancelQueries({ queryKey: fleetKeys.all })
            const previousList = qc.getQueryData<Aircraft[]>(fleetKeys.all)
            const previousDetail = qc.getQueryData<AircraftDetail>(detailKey)

            const patch = toPatch(vars)
            qc.setQueryData<Aircraft[]>(fleetKeys.all, (old) =>
                old?.map((a) => (a.id === aircraftId ? { ...a, ...patch } : a)),
            )
            qc.setQueryData<AircraftDetail>(detailKey, (old) => old && { ...old, ...patch })
            return { previousList, previousDetail }
        },
        onError: (_err, _vars, ctx) => {
            qc.setQueryData(fleetKeys.all, ctx?.previousList)
            qc.setQueryData(detailKey, ctx?.previousDetail)
        },
        onSettled: () => qc.invalidateQueries({ queryKey: fleetKeys.all }),
    })
}

export const useGroundAircraft = (id: string) =>
    useAircraftStatusMutation(
        id,
        (reason: string) => groundAircraft(id, reason),
        (reason) => ({ status: 'grounded', groundedReason: reason }),
    )

export const useReturnToService = (id: string) =>
    useAircraftStatusMutation(
        id,
        () => returnToService(id),
        () => ({ status: 'available', groundedReason: undefined }),
    )