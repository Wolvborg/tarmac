import { Link, useLocation } from 'react-router-dom'
import type { Aircraft } from '../../types/fleet'
import { StatusBadge } from '../../components/StatusBadge'
import { formatDate } from '../../lib/format'

export function FleetTable({ aircraft }: { aircraft: Aircraft[] }) {
    const { search } = useLocation()

    return (
        <div className="overflow-x-auto rounded-lg border border-slate-200 bg-white" role="region" aria-label="Fleet table" tabIndex={0}>
            <table className="w-full min-w-[640px] text-sm">
                <caption className="sr-only">Aircraft fleet status</caption>
                <thead className="bg-slate-50 text-left text-slate-600">
                    <tr>
                        <th scope="col" className="px-3 py-2 font-medium">Tail</th>
                        <th scope="col" className="px-3 py-2 font-medium">Model</th>
                        <th scope="col" className="px-3 py-2 font-medium">Base</th>
                        <th scope="col" className="px-3 py-2 font-medium">Status</th>
                        <th scope="col" className="px-3 py-2 font-medium">Next inspection</th>
                        <th scope="col" className="px-3 py-2 text-right font-medium">Flight hrs</th>
                    </tr>
                </thead>
                <tbody className="divide-y divide-slate-100">
                    {aircraft.map((a) => (
                        <tr key={a.id} className="hover:bg-slate-50">
                            <th scope="row" className="px-3 py-2 text-left font-medium">
                                <Link
                                    to={{ pathname: `/aircraft/${a.id}`, search }}
                                    className="text-sky-700 underline underline-offset-2 hover:text-sky-900 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-sky-700"
                                >
                                    {a.tailNumber}
                                </Link>
                            </th>
                            <td className="px-3 py-2">{a.model}</td>
                            <td className="px-3 py-2">{a.base}</td>
                            <td className="px-3 py-2"><StatusBadge status={a.status} /></td>
                            <td className="px-3 py-2">{formatDate(a.nextInspectionDue)}</td>
                            <td className="px-3 py-2 text-right tabular-nums">{a.flightHours.toLocaleString()}</td>
                        </tr>
                    ))}
                </tbody>
            </table>
        </div>
    )
}