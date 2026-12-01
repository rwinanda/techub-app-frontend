export default function RatingSummary() {
    return (
        <div className="flex gap-1 items-center">
            <span className="font-medium">
                Sold
            </span>
            <span className="text-gray-500">
                200
            </span>
            <span className="mx-2 text-gray-700">|</span>
            <span className="text-yellow-500" aria-hidden="true">
                ★
            </span>
            <span className="font-medium text-gray-700">
                4.5
            </span>
        </div>
    )
}