import Link from "next/link";

export default function Footer() {
    return (
        <footer className="border-t border-slate-200 bg-white px-8 py-10">

            <div className="mx-auto flex max-w-7xl flex-col justify-between gap-5 md:flex-row">

                <h2 className="text-2xl font-bold text-indigo-600">
                    LearnHub.
                </h2>

                <p className="text-sm text-slate-500">
                    © 2026 LearnHub. All rights reserved.
                </p>

                <div className="flex gap-6 text-sm text-slate-500">
                    <Link href="/about">About</Link>
                    <Link href="/courses">Courses</Link>
                    <Link href="/contact">Contact</Link>
                </div>

            </div>

        </footer>
    )
}