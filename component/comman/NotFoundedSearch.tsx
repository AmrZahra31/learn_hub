import { Dispatch,SetStateAction } from "react";
type Props={
    setSearch:Dispatch<SetStateAction<string>>
    setSelectedCategory: Dispatch<SetStateAction<string>>
    setSelectedLevel?:Dispatch<SetStateAction<string>>
    title:string
    head:string
}


export default function NotFoundedSearch({setSearch,setSelectedCategory,setSelectedLevel,title,head}:Props){

  const handleClearFilters= ()=>{
    setSearch("");
    setSelectedCategory("All");
    setSelectedLevel?.("All Levels");
  }
    return(
        <div className="rounded-2xl bg-white py-20 text-center">
                <div className="text-5xl">🔍</div>

                <h3 className="mt-5 text-xl font-bold text-slate-900">
                  {title}
                </h3>

                <p className="mt-2 text-slate-500">
                  {head}
                </p>

                <button
                  onClick={handleClearFilters}
                  className="mt-5 font-semibold text-blue-600 hover:underline"
                >
                  Clear Filters
                </button>
              </div>

    )
        
}