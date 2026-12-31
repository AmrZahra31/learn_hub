import { Dispatch, SetStateAction } from "react"

type Props={
    selectedSpecialty:string
    setSelectedSpecialty: Dispatch<SetStateAction<string>>
    specialties:string[]
}
export default function SpecialtyFilter({selectedSpecialty,setSelectedSpecialty,specialties}:Props){
    return(
        <select
            value={selectedSpecialty}
            onChange={(e) => setSelectedSpecialty(e.target.value)}
            className="rounded-xl border border-slate-200 bg-white px-5 py-3 text-slate-700 outline-none focus:border-blue-500"
          >
            {specialties.map((specialty) => (
              <option key={specialty} value={specialty}>
                {specialty === "All" ? "All Specialties" : specialty}
              </option>
            ))}
          </select>
    )
}