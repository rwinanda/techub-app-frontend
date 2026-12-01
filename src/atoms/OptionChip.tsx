import React from "react"

interface OptionChipProps {
    selected: boolean
    className: string
    children: React.ReactNode
    onClick: () => void
}

export default function OptionChip({ selected = false, className = "", children, ...props }: OptionChipProps) {
    const border = selected ? "border-[#708F9A]" : "border-gray-300"

    return (
        <button
            type="button"
            aria-pressed={selected}
            className={`rounded-lg border p-2 ${border} hover:border-[#708F9A] ${className}`}
            {...props}
        >
            {children}
        </button>
    )
}