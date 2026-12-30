import { CourseType } from "@/types"
import Link
 from "next/link"
type Props={
    course:CourseType
}
export default function CourseCard({course}:Props){
    return(
            <div
                    key={course.course_Id}
                    className="overflow-hidden rounded-2xl border border-slate-100 bg-white transition hover:-translate-y-1 hover:shadow-xl"
                  >

                    {/* Image Placeholder */}
                    <div className="flex h-44 items-center justify-center bg-blue-50 text-7xl">
                      {course.image}
                    </div>

                    <div className="p-5">

                      <div className="flex items-center justify-between">
                        <span className="rounded-full bg-blue-50 px-3 py-1 text-xs font-semibold text-blue-600">
                          {course.category}
                        </span>

                        <span className="text-sm text-amber-500">
                          ★ {course.rating}
                        </span>
                      </div>

                      <h3 className="mt-4 min-h-14 text-lg font-bold text-slate-900">
                        {course.course_Name}
                      </h3>

                      <p className="mt-2 text-sm text-slate-500">
                        By {course.instructor}
                      </p>

                      <div className="mt-4 flex justify-between text-xs text-slate-500">
                        <span>◷ {course.duration}</span>
                        <span>👥 {course.students} Students</span>
                      </div>

                      <div className="mt-5 flex items-center justify-between border-t border-slate-100 pt-4">

                        <div>
                          <p className="text-xs text-slate-400">
                            Course Price
                          </p>

                          <p className="text-xl font-bold text-blue-600">
                            {course.price} EGP
                          </p>
                        </div>

                        <Link
                          href={`/courses/details/${course.course_Id}`}
                          className="rounded-lg bg-blue-600 px-4 py-2 text-sm font-semibold text-white transition hover:bg-blue-700"
                        >
                          View Course
                        </Link>

                      </div>

                    </div>

                  </div>
    )
}