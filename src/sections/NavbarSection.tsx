import { Button } from "@/atoms/Button";
import { ProfileButton } from "@/molecules/ProfileButton";
import { SearchBar } from "@/molecules/SearchBar";

export default function NavbarSection() {
    return (
        <nav className="fixed top-0 left-0 right-0 z-20 flex flex-row justify-between items-center gap-4 px-4 py-3 border-b bg-white border-[#B0B0B0]">
            <div className="flex items-center gap-3 min-w-0">
                <a className="shrink-0 font-semibold">
                    Techub
                </a>
                <SearchBar />
                <Button bgHover="hover:bg-[#F1F4F7]">
                    Categories
                </Button>
            </div>
            <ProfileButton />
        </nav>
    )
}