import { Button } from "@/atoms/Button";
import IconButton from "@/atoms/IconButton";
import { ProfileButton } from "@/molecules/ProfileButton";
import { SearchBar } from "@/molecules/SearchBar";

export default function NavbarSection() {
    return (
        <nav className="fixed top-0 left-0 right-0 z-20 flex flex-row justify-between items-center gap-4 px-4 py-3 border-b bg-white border-[#B0B0B0]">
            {/* Left side */}
            <div className="flex items-center gap-3 min-w-0">
                <a className="shrink-0 font-semibold">
                    Techub
                </a>
                <SearchBar />
                <Button bgHover="hover:bg-[#F1F4F7]">
                    Categories
                </Button>
            </div>

            {/* Right Side */}
            <div className="flex h-fit items-center gap-2">
                <div className="flex">
                    <IconButton
                        icon="akar-icons:cart"
                        label="cart"
                        className="hover:bg-gray-100 p-2 rounded-lg"
                        size={24}
                    />
                    <IconButton
                        icon="basil:notification-outline"
                        label="notification"
                        className="hover:bg-gray-100 p-2 rounded-lg"
                        size={24}
                    />
                </div>

                {/* Vertical divider */}
                <div className="w-px h-8 bg-gray-100 mx-2" />
                <ProfileButton />
            </div>
        </nav>
    )
}