export function ErrorState({ message, onRetry }: { message: string; onRetry: () => void }) {
    return (
        <div role="alert" className="my-6 rounded-lg border border-red-200 bg-red-50 p-6 text-center text-red-900">
            <p className="mb-3">{message}</p>
            <button onClick={onRetry} className="rounded-md bg-red-700 px-4 py-2 text-sm font-medium text-white hover:bg-red-800 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-red-700">
                Retry
            </button>
        </div>
    )
}