interface CardProps {
    title: string;
    rating: number;
    sold: number;
    price: number;
}

export default function Card({title, rating, sold, price}: CardProps) {
    const formatSold = (sold: number) => {
        return new Intl.NumberFormat('en', {
            notation: 'compact',
            maximumFractionDigits: 1,
        }).format(sold);
    };

    const formatPrice = (price: number) => {
        return new Intl.NumberFormat('id-ID', {
            maximumFractionDigits: 0
        }).format(price);
    };
    
    return (
        <div className="flex flex-col rounded-xl w-full gap-1">
            {/* Picture */}
            <div className="relative aspect-square bg-gray-100 h-40 rounded-xl">

            </div>

            {/* Title */}
            <h3 className="text-sm font-medium leading-5 line-clamp-2 lg:line-clamp-1">
                {title}
            </h3>

            {/* Rating */}
            <div className="flex items-center gap-1 text-xs">
                <span className="text-yellow-500">
                    ★
                </span>
                <span className="font-medium text-gray-700">
                    {rating}
                </span>
                <span className="text-gray-400">|</span>
                <span className="text-gray-500">
                    {formatSold(sold)} sold
                </span>
            </div>

            {/* Price */}
            <div className="flex items-end">
                <p className="flex">
                    Rp
                </p>
                <p className="flex text-lg font-bold">
                    {formatPrice(price)}
                </p>
            </div>
        </div>
    )
}