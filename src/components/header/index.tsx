import Link from "next/link";

export default function Header(){
    return(
        <header className="bg-fuchsia-950 text-white p-6 ">
            <nav>
                <ul className="flex items-center gap-6 text-white ">
                    <li>
                        <Link href="/">Página Inicial</Link>
                    </li>
                    <li>
                        <Link href="/dashboard">Dashboard</Link>
                    </li>
                </ul>
            </nav>
        </header>
    )
}