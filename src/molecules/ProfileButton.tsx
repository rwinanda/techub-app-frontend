import Link from "next/link"

export const ProfileButton = () => {
    return (
        <div className="flex flex-row gap-2">
            <p>
                Gambar
            </p>
            <Link href={""}>
                Profile
            </Link>
        </div>
    )
}