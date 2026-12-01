// import Image from "next/image";
import { Icon } from "@iconify/react";

interface CategoryChipProps {
    title: string
    icon: string
}

export default function CategoryChip({title, icon}:CategoryChipProps) {
    return (
        <div className={`flex flex-row items-center gap-2 h-full border p-2 rounded-2xl cursor-pointer `}>
            <Icon icon={icon} style={{ fontSize: '32px' }}/>
            
            <p className="text-sm font-medium">
                {title}
            </p>
        </div>
    )
}