import IconButton from "@/atoms/IconButton";
import QuantityStepper from "@/molecules/QuantityStepper";
import { Dispatch, SetStateAction } from "react";

interface CartSubMenuInterface {
    quantity: number
    setQuantity: Dispatch<SetStateAction<number>>
}

export default function CartSubMenu({
    quantity,
    setQuantity
}: CartSubMenuInterface) {
    return (
        <div className="flex flex-row items-center gap-6">
            <QuantityStepper
                value={quantity}
                onChange={setQuantity}
            />
            <span>
                Stock: 50
            </span>
            <div className="flex items-center justify-center border border-gray-300 rounded-lg p-1">
                <IconButton
                    icon="akar-icons:heart"
                    label="heart"
                    size={28}
                    color="#4a5565 "
                />
            </div>
        </div>
    )
}