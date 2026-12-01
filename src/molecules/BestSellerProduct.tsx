import Card from "../atoms/Card";

export default function BestSellerProduct() {
    const products = [
        {
            title: "Apple Watch Series SE 40MM Starlight Alumunium Case",
            rating: 4.7,
            sold: 1321,
            price: 7999000
        },
        {
            title: "Sony Playstation 5 Disc Edition",
            rating: 4.9,
            sold: 300,
            price: 12999000
        },
        {
            title: "Iphone 17 Pro",
            rating: 4.8,
            sold: 420,
            price: 19999000
        },{
            title: "Apple Watch Series SE 40MM Starlight Alumunium Case",
            rating: 4.7,
            sold: 1321,
            price: 7999000
        },
        {
            title: "Sony Playstation 5 Disc Edition",
            rating: 4.9,
            sold: 300,
            price: 12999000
        },
        {
            title: "Iphone 17 Pro",
            rating: 4.8,
            sold: 420,
            price: 19999000
        },{
            title: "Apple Watch Series SE 40MM Starlight Alumunium Case",
            rating: 4.7,
            sold: 1321,
            price: 7999000
        },
        {
            title: "Sony Playstation 5 Disc Edition",
            rating: 4.9,
            sold: 300,
            price: 12999000
        }
    ]

    return (
        <div className="flex flex-col border border-[#C5C5C5] rounded-lg p-4 gap-3">
            <p className="text-2xl font-bold">
                Best Seller
            </p>

            <div className="grid lg:grid-cols-6 md:grid-cols-4 grid-cols-2 gap-2">
                {products.map((product, index) => {
                    return (
                        <Card title={product.title} rating={product.rating} sold={product.sold} price={product.price} key={index}/>
                    )
                })}
                
            </div>
        </div>
    )
}