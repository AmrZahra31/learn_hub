"use client"
import Link from "next/link"
import { usePathname } from "next/navigation"

export default function Navbar() {
    const pathname = usePathname();
    const navLinks = [
        { name: "Home", href: "/" },
        { name: "Courses", href: "/courses" },
        { name: "Instructors", href: "/instructor" },
        { name: "About", href: "/about" },
    ]
    return (

        <nav className="flex items-center justify-between px-8 py-5 bg-white border-b border-slate-100">

            <h1 className="text-2xl font-bold text-indigo-600">
                <Link href="/">Learn<span className="text-slate-900">Hub.</span></Link>
            </h1>

            <div className="hidden md:flex items-center gap-8 text-sm font-medium text-slate-600">
                {navLinks?.map((link)=>{
                    const isActive = pathname === "/"?
                    pathname === link.href
                    :((pathname === link.href || pathname.startsWith(`${link.href}/`)) && pathname !== "/");
                    return(
                        <Link key={link.href} href={link.href} className={`hover:text-indigo-600 ${isActive ? "text-indigo-600" : ""}`}>{link.name}</Link>
                    )
                })}
                
            </div>

            <div className="flex items-center gap-4">
                <Link href="/login" className="hidden sm:block font-medium">
                    Login
                </Link>

                <Link
                    href="/register"
                    className="rounded-xl bg-indigo-600 px-5 py-3 text-sm font-semibold text-white hover:bg-indigo-700"
                >
                    Get Started
                </Link>
            </div>

        </nav>
    )
}