import BestSellerProduct from "@/molecules/BestSellerProduct";
import TopCategoriesProduct from "@/molecules/TopCategoriesProduct";
import CartSection from "./CartSection";

export default function ContentSection() {
    
    return (
        <div className="flex flex-col mt-20 gap-2">
            <CartSection />
            <TopCategoriesProduct />
            <BestSellerProduct />
            
            <p>
                Lorem ipsum, dolor sit amet consectetur adipisicing elit. Quo excepturi nisi vel rerum nostrum obcaecati veniam nam saepe ut porro fugiat eaque consequuntur, ullam autem similique officiis impedit rem eos.
            </p>

            <p>
                Lorem ipsum dolor sit amet consectetur adipisicing elit. Velit repellendus expedita ullam saepe quam esse delectus ab quisquam vitae voluptatem temporibus quas doloribus nobis perferendis quia, magnam recusandae dolores quos!
            </p>
        </div>
    )
}