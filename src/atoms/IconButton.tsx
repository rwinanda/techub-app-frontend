import { Icon } from "@iconify/react";
import React from "react";

interface IconButtonProps extends React.ButtonHTMLAttributes<HTMLButtonElement> {
    icon: string
    label: string
    size?: number
    color?: string
    // onClick: () => void
}

export default function IconButton({ icon, label, size = 32, color, className = "", ...props }: IconButtonProps) {
    return (
        <button
            type="button"
            aria-label={label}
            className={`cursor-pointer disabled:cursor-not-allowed disabled:opacity-40 ${className}`}
            {...props}
        >
            <Icon
                icon={icon}
                style={{
                    fontSize: size,
                    color: color
                }} />
        </button>
    )
}