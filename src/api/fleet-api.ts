import type { Aircraft, AircraftDetail } from '../types/fleet'
import { seedFleet } from './mock-data'

export const apiConfig = {
    minLatency: 300,
    maxLatency: 900,
    listFailureRate: 0.1,
    mutationFailureRate: 0.2,
}

let db: AircraftDetail[] = seedFleet()

const sleep = (ms: number) => new Promise((r) => setTimeout(r, ms))
const latency = () =>
    sleep(apiConfig.minLatency + Math.random() * (apiConfig.maxLatency - apiConfig.minLatency))

async function maybeFail(rate: number, message: string) {
    await latency()
    if (Math.random() < rate) throw new Error(message)
}

const toSummary = ({ workItems: _w, ...aircraft }: AircraftDetail): Aircraft => aircraft

export async function fetchFleet(): Promise<Aircraft[]> {
    await maybeFail(apiConfig.listFailureRate, 'Could not load fleet data. Please retry.')
    return db.map(toSummary)
}

export async function fetchAircraft(id: string): Promise<AircraftDetail> {
    await maybeFail(apiConfig.listFailureRate, 'Could not load aircraft details.')
    const found = db.find((a) => a.id === id)
    if (!found) throw new Error('Aircraft not found.')
    return structuredClone(found)
}

export async function groundAircraft(id: string, reason: string): Promise<Aircraft> {
    await maybeFail(apiConfig.mutationFailureRate, 'Failed to ground aircraft. Try again.')
    const target = db.find((a) => a.id === id)
    if (!target) throw new Error('Aircraft not found.')
    target.status = 'grounded'
    target.groundedReason = reason
    return toSummary(target)
}

export async function completeWorkItem(aircraftId: string, workItemId: string) {
    await maybeFail(apiConfig.mutationFailureRate, 'Failed to update work item. Try again.')
    const item = db.find((a) => a.id === aircraftId)?.workItems.find((w) => w.id === workItemId)
    if (!item) throw new Error('Work item not found.')
    item.status = 'completed'
    return structuredClone(item)
}

export async function returnToService(id: string): Promise<Aircraft> {
    await maybeFail(apiConfig.mutationFailureRate, 'Failed to return aircraft to service. Try again.')
    const target = db.find((a) => a.id === id)
    if (!target) throw new Error('Aircraft not found.')
    target.status = 'available'
    target.groundedReason = undefined
    return toSummary(target)
}