export interface Product {
    product_name: string
    price: number
    sold: number
    rating: number
    variants: ProductVariant[]
}

export interface ProductVariant {
    id: string
    label: string
    options: string[]
}

export interface OrderPayload {
    variants: Record<string, string>
    quantity: number
}