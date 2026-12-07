import Breadcrumb from "@/atoms/Breadcrumb";
import ProductGallery from "./ProductDetail/ProductGallery";
import ProductInfo from "./ProductDetail/ProductInfo";
import ProductDesc from "./ProductDetail/ProductDesc";

export default function ProductDetailSection() {
    const product = {
        product_name: "Apple iPhone 15 128GB Garansi Resmi",
        price: 15000000,
        sold: 200,
        rating: 4.5,
        variants: [
            { id: "storage", label: "Storage", options: ["128 GB", "256 GB", "320 GB", "512 GB"] },
            { id: "color", label: "Color", options: ["Black", "Silver", "Blue"] },
        ],
        items: [
            "images", "images2", "image3", "images4", "images5", "images6"
        ]
    }

    return (
        <div className="flex flex-col px-4 min-h-screen">
            <Breadcrumb />
            <div className="flex flex-col gap-4">
                <div className="flex flex-col md:flex-row gap-4 border border-red-100">
                    <ProductGallery items={product.items}/>
                    <ProductInfo product={product} />
                </div>
                <div className="flex flex-col border border-red-100">
                    <ProductDesc />
                </div>
            </div>
        </div>
    )
}