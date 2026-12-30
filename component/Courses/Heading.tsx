import { Dispatch, SetStateAction } from "react"

type Props={
    sortBy:string
    setSortBy: Dispatch<SetStateAction<string>>
}

export default function Heading({sortBy,setSortBy}:Props){
    return(
        <div className="mb-10 flex flex-col justify-between gap-5 md:flex-row md:items-center">

          <div>
            <span className="font-semibold text-blue-600">
              OUR COURSES
            </span>

            <h2 className="mt-2 text-3xl font-bold text-slate-900">
              Explore All Courses
            </h2>

            <p className="mt-2 text-slate-500">
              Find the perfect course for your learning journey.
            </p>
          </div>

          {/* Sort */}
          <select
            value={sortBy}
            onChange={(e) => setSortBy(e.target.value)}
            className="rounded-xl border border-slate-200 bg-white px-4 py-3 text-slate-700 outline-none focus:border-blue-500"
          >
            <option value="popular">Most Popular</option>
            <option value="rating">Highest Rated</option>
            <option value="price-low">Price: Low to High</option>
            <option value="price-high">Price: High to Low</option>
          </select>

        </div>
    )
}