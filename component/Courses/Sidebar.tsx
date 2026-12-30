import { Dispatch,SetStateAction } from "react"
type Props={
    categories:string[]
    selectedCategory:string
    setSelectedCategory:Dispatch<SetStateAction<string>>
    levels:string[]
    setSelectedLevel:Dispatch<SetStateAction<string>>
    selectedLevel:string
}

export default function Sidebar({categories,setSelectedCategory,selectedCategory,levels,setSelectedLevel,selectedLevel}:Props){
    return(
        <aside className="h-fit rounded-2xl border border-slate-100 bg-white p-6 shadow-sm">

            <h3 className="text-xl font-bold text-slate-900">
              Categories
            </h3>

            <div className="mt-5 space-y-4">

              {categories.map((category) => (
                <button
                  key={category}
                  onClick={() => setSelectedCategory(category)}
                  className={`block w-full rounded-lg px-3 py-2 text-left transition ${
                    selectedCategory === category
                      ? "bg-blue-50 font-semibold text-blue-600"
                      : "text-slate-600 hover:bg-slate-50"
                  }`}
                >
                  {category}
                </button>
              ))}

            </div>

            <hr className="my-7 border-slate-100" />

            <h3 className="text-xl font-bold text-slate-900">
              Course Level
            </h3>

            <div className="mt-5 space-y-4">

              {levels.map((level) => (
                <button
                  key={level}
                  onClick={() => setSelectedLevel(level)}
                  className={`block w-full rounded-lg px-3 py-2 text-left transition ${
                    selectedLevel === level
                      ? "bg-blue-50 font-semibold text-blue-600"
                      : "text-slate-600 hover:bg-slate-50"
                  }`}
                >
                  {level}
                </button>
              ))}

            </div>

          </aside>
    )
}