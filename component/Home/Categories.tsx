import Link from "next/link"
import { categoriesData } from "@/data"


export default function CategoriesSection(){
    return(
        
        <section className="mx-auto max-w-7xl px-8 py-16">

          <div className="mb-10 flex items-center justify-between">
            <div>
              <p className="font-semibold text-indigo-600">Explore</p>
              <h2 className="mt-2 text-3xl font-bold">
                Browse Categories
              </h2>
            </div>

            <Link href="/courses" className="font-semibold text-indigo-600">
              View All →
            </Link>
          </div>

          <div className="grid grid-cols-2 gap-5 md:grid-cols-4">

            {categoriesData.map((category) => (
              <div
                key={category.name}
                className="cursor-pointer rounded-2xl border border-slate-100 bg-white p-6 transition hover:-translate-y-1 hover:shadow-xl"
              >
                <div className="text-4xl">{category.icon}</div>

                <h3 className="mt-5 font-bold">
                  {category.name}
                </h3>

                <p className="mt-2 text-sm text-slate-500">
                  {category.courses} Courses
                </p>
              </div>
            ))}

          </div>
        </section>
    )
}