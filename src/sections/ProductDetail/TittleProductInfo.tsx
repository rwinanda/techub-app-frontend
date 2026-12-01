interface TittleProductInfoProps {
    name: string
}

export default function TittleProductInfo({name}: TittleProductInfoProps) {
    return (
        <h1 className="text-2xl font-semibold">
            {name}
        </h1>
    )
}