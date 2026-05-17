"use client"

import Link from "next/link"
import { usePathname } from "next/navigation"

const Header = () => {
    const pathname = usePathname()

    const getLinkClass = (path) =>
        `px-5 py-2 rounded-lg transition-all duration-300 cursor-pointer ${
            pathname === path
                ? "bg-cyan-500 text-white shadow-lg"
                : "text-slate-300 hover:bg-slate-800 hover:text-white"
        }`

    return (
        <nav className="w-full sticky top-0 z-10 bg-slate-950 border-b border-slate-800 shadow-2xl">
            <div className="max-w-7xl mx-auto px-8 py-4 flex items-center justify-between">

                {/* Logo */}
                <div className="text-2xl font-bold tracking-wide text-white">
                    Stream<span className="text-cyan-400">Flix</span>
                </div>

                {/* Navigation Links */}
                <div className="flex items-center gap-3">
                    <Link href="/">
                        <button className={getLinkClass("/")}>
                            Home
                        </button>
                    </Link>

                    <Link href="/movies">
                        <button className={getLinkClass("/movies")}>
                            Movies
                        </button>
                    </Link>

                    <Link href="/tv-shows">
                        <button className={getLinkClass("/tv-shows")}>
                            TV Shows
                        </button>
                    </Link>

                    <Link href="/contact-us">
                        <button className={getLinkClass("/contact-us")}>
                            Contact Us
                        </button>
                    </Link>
                </div>
            </div>
        </nav>
    )
}

export default Header