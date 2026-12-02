export type AircraftStatus = 'available' | 'in-maintenance' | 'grounded' | 'due-soon'
export type WorkItemType = 'A-check' | 'C-check' | 'defect' | 'AD-compliance'
export type Priority = 'low' | 'medium' | 'high' | 'critical'
export type WorkItemStatus = 'open' | 'in-progress' | 'completed'

export interface WorkItem {
    id: string
    aircraftId: string
    type: WorkItemType
    title: string
    priority: Priority
    status: WorkItemStatus
    dueDate: string // ISO date
    assignee: string
}

export interface Aircraft {
    id: string
    tailNumber: string
    model: string
    base: string
    status: AircraftStatus
    flightHours: number
    nextInspectionDue: string // ISO date
    groundedReason?: string
}

export interface AircraftDetail extends Aircraft {
    workItems: WorkItem[]
}