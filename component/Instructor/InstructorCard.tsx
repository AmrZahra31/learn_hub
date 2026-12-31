import { InstructorType } from "@/types"
import Link from "next/link"
import Image from "next/image"

type Props={
    instructor:InstructorType

}
export default function InstructorCard({instructor}:Props){
    return(
        <div
                key={instructor.id}
                className="group overflow-hidden rounded-2xl border border-slate-100 bg-white transition duration-300 hover:-translate-y-2 hover:shadow-xl"
              >

                {/* Profile Header */}
                <div className="relative flex h-48 items-center justify-center bg-gradient-to-br from-blue-100 to-indigo-100">

                  
                 {instructor.image.startsWith("http") ?(
                  <div className="flex h-28 w-28 items-center justify-center rounded-full border-4 border-white bg-white text-6xl shadow-lg"> <Image  width={50} height={50} className="w-full rounded-full" loading="lazy" src={instructor.image} alt={instructor.name}/></div> ):
                  <div className="flex h-28 w-28 items-center justify-center rounded-full border-4 border-white bg-white text-6xl shadow-lg">
                    {instructor.image}
                  </div>
                 }

                <span className="absolute right-5 top-5 rounded-full bg-white px-3 py-1 text-xs font-semibold text-blue-600 shadow-sm">
                    {instructor.specialty}
                  </span>
                  

                </div>

                {/* Content */}
                <div className="p-6">

                  <div className="text-center">

                    <h3 className="text-xl font-bold text-slate-900">
                      {instructor.name}
                    </h3>

                    <p className="mt-2 text-sm text-slate-500">
                      {instructor.experience}
                    </p>

                    <div className="mt-3 flex items-center justify-center gap-1 text-sm text-amber-500">
                      <span>★</span>
                      <span className="font-bold">
                        {instructor.rating}
                      </span>
                      <span className="text-slate-400">
                        Instructor Rating
                      </span>
                    </div>

                  </div>

                  <p className="mt-5 min-h-20 text-center text-sm leading-7 text-slate-500">
                    {instructor.description}
                  </p>

                  {/* Statistics */}
                  <div className="mt-5 grid grid-cols-2 border-y border-slate-100 py-5">

                    <div className="text-center">
                      <p className="text-xl font-bold text-slate-900">
                        {instructor.students.toLocaleString("en-US")}
                      </p>
                      <p className="mt-1 text-xs text-slate-400">
                        Students
                      </p>
                    </div>

                    <div className="border-l border-slate-100 text-center">
                      <p className="text-xl font-bold text-slate-900">
                        {instructor.coursesList.length}
                      </p>
                      <p className="mt-1 text-xs text-slate-400">
                        Courses
                      </p>
                    </div>

                  </div>

                  {/* Button */}
                  <Link
                    href={`/instructor/${instructor.id}`}
                    className="mt-5 block rounded-xl bg-blue-50 py-3 text-center font-semibold text-blue-600 transition hover:bg-blue-600 hover:text-white"
                  >
                    View Profile →
                  </Link>

                </div>

              </div>
    )
}