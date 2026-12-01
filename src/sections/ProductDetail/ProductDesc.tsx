import DescriptionDetail from "./DescriptionDetail";
import SpesificationProduct from "./SpesificationProduct";

export default function ProductDesc() {
    return (
        <div className="flex flex-col w-full p-2 gap-8">
            <SpesificationProduct />
            <DescriptionDetail />
        </div>
    )
}