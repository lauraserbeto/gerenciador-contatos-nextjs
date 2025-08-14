import Link from "next/link";

interface ButtonProps{
    href: string;
    children: React.ReactNode;
}

export default function Button({href, children}: ButtonProps){

    return(
        <div>
            <Link href={href}>
                <button className="rounded-md bg-blue-950 px-6 py-3 font-semibold">
                    {children}
                </button>
            </Link>
        </div>
    )
}