import { useSearchParams } from 'react-router-dom'
import type { Filters } from './filters'

export function useFleetFilters() {
    const [params, setParams] = useSearchParams()

    const filters: Filters = {
        q: params.get('q') ?? '',
        status: (params.get('status') ?? 'all') as Filters['status'],
        base: params.get('base') ?? 'all',
        sort: (params.get('sort') ?? 'inspection') as Filters['sort'],
    }

    const setFilter = (key: keyof Filters, value: string) =>
        setParams(
            (prev) => {
                const next = new URLSearchParams(prev)
                if (!value || value === 'all') next.delete(key)
                else next.set(key, value)
                return next
            },
            { replace: true }, // don't pollute browser history on every keystroke
        )

    const reset = () => setParams({}, { replace: true })

    return { filters, setFilter, reset }
}