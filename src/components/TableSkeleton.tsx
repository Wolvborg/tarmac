export function TableSkeleton({ rows = 8 }: { rows?: number }) {
    return (
        <div role="status" aria-label="Loading fleet" className="space-y-2">
            {Array.from({ length: rows }, (_, i) => (
                <div key={i} className="h-10 animate-pulse rounded bg-slate-200 motion-reduce:animate-none" />
            ))}
        </div>
    )
}