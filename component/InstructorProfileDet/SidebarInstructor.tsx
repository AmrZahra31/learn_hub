import { InstructorType } from "@/types"
import Link from "next/link"
type Props={
    instructor: InstructorType
}
export default function SidebarInstructor({instructor}:Props){
    return(
        <aside>
            <div className="bg-white rounded-2xl p-7 shadow-sm border border-slate-100 sticky top-6">
              <h2 className="text-xl font-bold text-slate-800 mb-6">
                Instructor Overview
              </h2>

              <div className="space-y-5">
                <div className="flex justify-between">
                  <span className="text-slate-500">Experience</span>
                  <span className="font-semibold text-slate-800">
                    {instructor.experience} Years
                  </span>
                </div>

                <div className="flex justify-between">
                  <span className="text-slate-500">Courses</span>
                  <span className="font-semibold text-slate-800">
                    {instructor.coursesList.length}
                  </span>
                </div>

                <div className="flex justify-between">
                  <span className="text-slate-500">Students</span>
                  <span className="font-semibold text-slate-800">
                    {instructor.students.toLocaleString("en-US")}
                  </span>
                </div>

                <div className="flex justify-between">
                  <span className="text-slate-500">Rating</span>
                  <span className="font-semibold text-slate-800">
                    ⭐ {instructor.rating}
                  </span>
                </div>

                <div className="border-t border-slate-100 pt-5">
                  <p className="text-sm text-slate-500">Email</p>
                  <p className="font-medium text-slate-800 break-all mt-1">
                    {instructor.email}
                  </p>
                </div>
              </div>

              <Link
                href="/contact"
                className="block text-center w-full mt-7 bg-blue-600 hover:bg-blue-700 text-white font-semibold py-3 rounded-xl transition"
              >
                Contact Instructor
              </Link>
            </div>
          </aside>
    )
}