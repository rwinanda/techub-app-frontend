"use client";

import IconButton from "@/atoms/IconButton";
import { useState } from "react";

const VISIBLE_COUNTS = 4;

const GAP = 16

export default function ProductGallery({ items }: { items: string[] }) {
    const [start, setStart] = useState(0);
    const [focus, setFocused] = useState<number | null>(null);
    const [pics, setPics] = useState(items[0])

    const canPrev = start > 0;
    const canNext = start + VISIBLE_COUNTS < items.length;

    const handlePrev = () => {
        setStart((s) => {
            if (s <= 0) return 0;
            return s - 1;
        })
    }

    const handleNext = () => {
        setStart((s) => {
            const maxStart = items.length - VISIBLE_COUNTS;
            if (s >= maxStart) return s;
            return s + 1;
        })
    }

    const handleFocus = (item: string, index: number) => {
        setFocused(index)
        setPics(item)
    }

    const thumbWidth = `calc((100% - ${(VISIBLE_COUNTS - 1) * GAP}px) / ${VISIBLE_COUNTS})`;

    return (
        <div className="flex flex-col gap-3 w-full md:w-1/3 p-2">
            <button className="cursor-pointer">
                <div className="flex items-center justify-center bg-gray-100 w-full aspect-square rounded-lg">
                    {pics}
                </div>
            </button>

            {/* Horizontal List */}
            <div className="relative">
                <div className="overflow-hidden rounded-lg">
                    <div
                        className="flex gap-4 transition-transform duration-300"
                        style={{
                            transform: `translateX(calc(-${start} * (${thumbWidth} + ${GAP}px)))`,
                        }}
                    >
                        {items.map((item, index) => (
                            <button
                                key={index}
                                onClick={() => handleFocus(item, index)}
                                className="cursor-pointer shrink-0"
                                style={{ width: thumbWidth }}
                            >
                                <div
                                    className={`flex items-center justify-center bg-gray-100 w-full aspect-square rounded-lg border ${index === focus ? "border-gray-500" : "border-transparent"
                                        }`}
                                >
                                    {item}
                                </div>
                            </button>
                        ))}
                    </div>
                </div>
                
                {/* Left and Right Navigation */}
                <IconButton
                    icon="akar-icons:chevron-left"
                    label="Prev"
                    color="white"
                    className={`
                        absolute top-1/2 -translate-y-1/2 left-0 w-5 h-10 flex items-center justify-center rounded-r-lg bg-gray-600 transition-opacity duration-200 cursor-pointer ${canPrev ? "opacity-100" : "opacity-0 pointer-events-none"}
                    `}
                    onClick={handlePrev}
                />

                <IconButton
                    icon="akar-icons:chevron-right"
                    label="Next"
                    color="white"
                    className={`
                        absolute top-1/2 -translate-y-1/2 right-0 w-5 h-10 flex items-center justify-center rounded-l-lg transition-opacity duration-200 cursor-pointer bg-gray-600 ${canNext ? "opacity-100" : "opacity-0 pointer-events-none"}
                    `}
                    onClick={handleNext}
                />
            </div>
        </div>
    )
}