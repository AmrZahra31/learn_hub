import { Dispatch, SetStateAction } from "react"


type Props={
    search:string
    setSearch:Dispatch<SetStateAction<string>>
}

export default function HerroSection({search,setSearch}:Props){
    return(
        <section className="bg-gradient-to-r from-blue-700 to-indigo-700 px-6 py-20 text-center text-white">

        <span className="rounded-full bg-white/20 px-4 py-2 text-sm">
          Explore Our Courses
        </span>

        <h1 className="mx-auto mt-6 max-w-3xl text-4xl font-bold md:text-5xl">
          Discover Courses That Help You Grow
        </h1>

        <p className="mx-auto mt-5 max-w-2xl text-blue-100">
          Learn new skills, improve your knowledge, and
          achieve your career goals with our expert instructors.
        </p>

        {/* Search */}
        <div className="mx-auto mt-9 flex max-w-2xl overflow-hidden rounded-xl bg-white p-2">
          <input
            type="search"
            value={search}
            onChange={(e) => setSearch(e.target.value)}
            placeholder="Search for courses or instructors..."
            className="min-w-0 flex-1 px-4 text-slate-800 outline-none"
          />
          

          <button className="rounded-lg bg-blue-600 px-6 py-3 font-semibold text-white hover:bg-blue-700">
            Search
          </button>
        </div>

      </section>
    )
}