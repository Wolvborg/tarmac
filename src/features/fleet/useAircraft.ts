import { useQuery } from '@tanstack/react-query'
import { fetchAircraft } from '../../api/fleet-api'
import { fleetKeys } from './useFleet'

export const useAircraft = (id: string) =>
    useQuery({ queryKey: fleetKeys.detail(id), queryFn: () => fetchAircraft(id), retry: 1 })