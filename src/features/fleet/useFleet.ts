import { useQuery } from '@tanstack/react-query'
import { fetchFleet } from '../../api/fleet-api'

export const fleetKeys = {
    all: ['fleet'] as const,
    detail: (id: string) => ['fleet', id] as const,
}

export const useFleet = () =>
    useQuery({ queryKey: fleetKeys.all, queryFn: fetchFleet, retry: 1 })