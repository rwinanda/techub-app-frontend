"use client";

import IconButton from "@/atoms/IconButton"
import React, { Dispatch, SetStateAction, useState } from "react"

interface QuantityStepperProps {
    value: number
    onChange: Dispatch<SetStateAction<number>>
    min?: number
    max?: number
}

export default function QuantityStepper({ value, onChange, min = 1, max = 5 }: QuantityStepperProps) {
    // While the user is typing we keep the raw text here (can be ""),
    // so they are free to delete everything. null = not editing.
    const [draft, setDraft] = useState<string | null>(null)

    const [isFocused, setIsFocused] = useState(false)

    const clamp = (n: number) => Math.min(max, Math.max(min, n));

    const step = (delta: number) => {
        setDraft(null);
        onChange(clamp(value + delta))
    }

    const handleInput = (e: React.ChangeEvent<HTMLInputElement>) => {
        const text = e.target.value

        // Allow an empty field 
        if (text === "") {
            setDraft("")
            return
        }

        // Ignore anything below 0 or min
        const number = Number(text)
        if (Number.isNaN(number) || number < min) return

        const next = clamp(number)
        setDraft(String(next))
        onChange(next)
    }

    const handleBlur = () => {
        if (draft === null) return
        onChange(clamp(Number(draft) || min))
        setDraft(null)
    }

    return (
        <div className={`
                flex w-fit items-center border rounded-lg p-1 transition-colors ${isFocused ? "border-[#708F9A]" : "border-gray-300"}
            `}>
            <IconButton
                icon="akar-icons:minus"
                label="Decrease quantity"
                disabled={value <= min}
                size={28}
                color="#d1d5dc"
                className="enabled:hover:bg-gray-100 items-center justify-center rounded-sm"
                onClick={() => step(-1)}
            />
            <input
                type="number"
                aria-label="Quantity"
                className="
                    h-full text-center leading-8
                    outline-none
                    [appearance:textfield]
                    [&::-webkit-inner-spin-button]:appearance-none
                    [&::-webkit-outer-spin-button]:appearance-none
                "
                min={min}
                max={max}
                value={draft ?? value}
                onFocus={() => setIsFocused(true)}
                onChange={handleInput}
                onWheel={(e) => e.currentTarget.blur()}
                onBlur={() => {
                    setIsFocused(false)
                    handleBlur()
                }
                }
            />
            <IconButton
                icon="akar-icons:plus"
                label="Increase quantity"
                size={28}
                color="#d1d5dc"
                disabled={value >= max}
                className="enabled:hover:bg-gray-100 rounded-sm items-center justify-center"
                onClick={() => step(1)}
            />
        </div>
    )
}