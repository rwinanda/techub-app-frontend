import NavbarSection from "@/sections/NavbarSection";
import ProductDetailSection from "@/sections/ProductDetailSection";

export default function ProductDetailsTemplate() {
    return (
        <div className="pt-20">
            <NavbarSection />
            <main>
                <ProductDetailSection />
            </main>
        </div>
    )
}