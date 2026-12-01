import React from "react"

interface ButtonProps {
    children: React.ReactNode
    bgColor?: string
    bgHover?: string
    border?: string
    textColor?: string
}

export const Button = ({ children, bgColor, bgHover, border, textColor = "text-black", ...props }: ButtonProps) => {
    return (
        <button
            className={`flex p-2 ${bgColor} ${bgHover} ${border} ${textColor} rounded-lg cursor-pointer`}
            {...props}
        >
            {children}
        </button>
    )
}