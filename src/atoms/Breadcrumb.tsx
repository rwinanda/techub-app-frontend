import Link from "next/link";

export default function Breadcrumb(){
    return(
        <nav aria-label="Breadcrumb" className="text-sm text-gray-500 mb-2">
            <ol className="flex flex-row items-center gap-2">
                <li>
                    <Link href={"/"} className="hover:text-gray-900">
                        Home
                    </Link>
                </li>
                <li aria-hidden="true">
                    &gt;
                </li>
                <li>
                    <Link href={"/handphone"} className="hover:text-gray-900">
                        Handphone
                    </Link>
                </li>
                <li aria-hidden="true">
                    &gt;
                </li>
                <li aria-current="page" className="text-gray-900 font-medium">
                    iPhone 16
                </li>
            </ol>
        </nav>
    )
}