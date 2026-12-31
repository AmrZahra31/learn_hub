import { Dispatch, SetStateAction } from "react"

type Props={
    search:string
    setSearch: Dispatch<SetStateAction<string>>
}
export default function HerroSection({search,setSearch}:Props){
    return(
        <section className="bg-gradient-to-r from-blue-700 to-indigo-700 px-6 py-20 text-center text-white">

        <span className="rounded-full bg-white/20 px-4 py-2 text-sm">
          Meet Our Experts
        </span>

        <h1 className="mx-auto mt-6 max-w-3xl text-4xl font-bold md:text-5xl">
          Learn From Experienced Instructors
        </h1>

        <p className="mx-auto mt-5 max-w-2xl leading-7 text-blue-100">
          Discover talented instructors who are passionate
          about sharing their knowledge and helping you succeed.
        </p>

        {/* Search */}
        <div className="mx-auto mt-9 max-w-xl">
          <input
            type="search"
            value={search}
            onChange={(e) => setSearch(e.target.value)}
            placeholder="Search instructors or specialties..."
            className="w-full rounded-xl bg-white px-5 py-4 text-slate-800 outline-none placeholder:text-slate-400 focus:ring-4 focus:ring-blue-300/30"
          />
        </div>

      </section>
    )
}