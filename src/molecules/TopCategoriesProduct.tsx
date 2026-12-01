import CategoryChip from "../atoms/CategoryChip";

export default function TopCategoriesProduct() {
    const categories = [
        {
            title: "Smartphone",
            icon: "hugeicons:tablet-smartphone"
        },
        {
            title: "Console",
            icon: "hugeicons:gamepad-01"
        },
        {
            title: "Headset",
            icon: "ic:baseline-headset"
        },
        {
            title: "PC & Accessories",
            icon: "iconoven:desktop-off"
        },
        {
            title: "Top-Up & Pulsa",
            icon: "energy-icons:smartphone-charging-20-bold"
        },
        {
            title: "Voucher Game",
            icon: "streamline-flex:discount-percent-coupon"
        }
    ];

    return (
        <div className="flex flex-col w-full border border-[#C5C5C5] rounded-lg p-4 gap-3">
            <p className="text-2xl font-bold">
                Top Categories Product
            </p>
            <div className="flex flex-row w-full gap-2 overflow-auto scrollbar-none">
                {categories.map((category, index) => {
                    return (
                        <CategoryChip title={category.title} icon={category.icon} key={index} />
                    )
                }
                )}
            </div>
        </div>
    )
}