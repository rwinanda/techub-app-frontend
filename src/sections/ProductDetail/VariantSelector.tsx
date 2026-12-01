import OptionChip from "@/atoms/OptionChip";

interface VariantSelectorInterface {
    label: string
    options: string[]
    value: string
    onChange: (option: string) => void
}

export default function VariantSelector({
    label, 
    options, 
    value, 
    onChange
}: VariantSelectorInterface) {
    return (
        <div className="flex flex-col gap-2">
            <div className="flex gap-1">
                <span className="font-bold">{label}:</span>
                <span className="text-gray-500">{value}</span>
            </div>
            <div className="flex gap-2" role="group" aria-label={label}>
                {options.map((option) => (
                    <OptionChip
                        key={option}
                        selected={option === value}
                        className="cursor-pointer"
                        onClick={() => onChange(option)}
                    >
                        {option}
                    </OptionChip>
                ))}
            </div>
        </div>
    )
}