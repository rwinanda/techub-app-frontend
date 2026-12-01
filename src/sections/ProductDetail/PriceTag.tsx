const rupiah = new Intl.NumberFormat("id-ID", {
    style: "currency",
    currency: "IDR",
    maximumFractionDigits: 0,
})

export default function PriceTag({value}: {value: number}) {
    return <p className="my-4 flex text-2xl font-bold">
        {rupiah.format(value)}
    </p>
}