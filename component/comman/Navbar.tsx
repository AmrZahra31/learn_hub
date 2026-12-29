import Link from "next/link"

export default function Navbar() {
    return (

        <nav className="flex items-center justify-between px-8 py-5 bg-white border-b border-slate-100">

            <h1 className="text-2xl font-bold text-indigo-600">
                <Link href="/">Learn<span className="text-slate-900">Hub.</span></Link>
            </h1>

            <div className="hidden md:flex items-center gap-8 text-sm font-medium text-slate-600">
                <Link href="/" className="text-indigo-600">Home</Link>
                <Link href="/courses" className="hover:text-indigo-600">Courses</Link>
                <Link href="/instructor" className="hover:text-indigo-600">Instructors</Link>
                <Link href="/about" className="hover:text-indigo-600">About</Link>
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