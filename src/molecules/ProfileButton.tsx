import { Icon } from "@iconify/react"

export const ProfileButton = () => {
    return (
        <button className="flex items-center  gap-2 cursor-pointer p-2 hover:bg-gray-100 rounded-lg">
            <Icon
                icon="iconamoon:profile-fill"
                style={{
                    fontSize: 24
                }}
            />
            
            <span>
                Adriano
            </span>
        </button>
    )
}