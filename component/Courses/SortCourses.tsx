import { Dispatch, SetStateAction } from "react"

type Props={
    sortBy:string
    setSortBy:Dispatch<SetStateAction<string>>
}
export default function SortCourses({sortBy,setSortBy}:Props){
    return(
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
    )
}