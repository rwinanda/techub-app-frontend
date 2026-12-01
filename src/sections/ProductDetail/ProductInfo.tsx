"use client";

import TittleProductInfo from "./TittleProductInfo"
import { Button } from "@/atoms/Button"
import RatingSummary from "./RatingSummary"
import PriceTag from "./PriceTag"
import VariantSelector from "./VariantSelector"
import { OrderPayload, Product } from "@/types/product"
import { useState } from "react"
import CartSubMenu from "./CartSubMenu";

interface ProductInfoProps {
    product: Product
    onAddToCart?: (order: OrderPayload) => void
    onPurchase?: (order: OrderPayload) => void
}

export default function ProductInfo({ product, onAddToCart, onPurchase }: ProductInfoProps) {

    const [selected, setSelected] = useState(() =>
        Object.fromEntries(product.variants.map((variant) => [variant.id, variant.options[0]]))
    );

    const [quantity, setQuantity] = useState(1);
    const selectVariant = (id: string, option: string) => setSelected((prev) => ({ ...prev, [id]: option }))

    const variants1 = product.variants[0].id
    const variants2 = product.variants[1].id

    return (
        <div className="flex flex-col w-full md:w-2/3 gap-1 p-2">
            <TittleProductInfo name={`${product.product_name} - ${selected[variants1]}, ${selected[variants2]}`} />

            <RatingSummary />

            <PriceTag value={product.price} />

            {/* Product Variant */}
            <div className="flex flex-col gap-4">
                {product.variants.map((variant) => (
                    <VariantSelector key={variant.id} label={variant.label} options={variant.options} value={selected[variant.id]} onChange={(option: string) => selectVariant(variant.id, option)} />
                ))}
            </div>

            {/* Cart */}
            <div className="flex flex-col gap-4 mt-10">
                <CartSubMenu quantity={quantity} setQuantity={setQuantity}/>
                <div className="mt-4 flex gap-4">
                    <Button bgColor="bg-[#708F9A]" bgHover="hover:bg-[#597885]" textColor="text-white" onClick={() => onAddToCart?.(order)}>
                        Add to Cart
                    </Button>
                    <Button border="border border-[#708F9A]" onClick={() => onPurchase?.(order)}>
                        Purchase Now
                    </Button>
                </div>
            </div>
        </div>
    )
}