import { courseData } from "@/data"
import Link from "next/link"

export default function FeaturedCourses(){
    return(
        <section className="bg-white py-20">

          <div className="mx-auto max-w-7xl px-8">

            <div className="mb-10">
              <p className="font-semibold text-indigo-600">
                Popular Courses
              </p>

              <h2 className="mt-2 text-3xl font-bold">
                Featured Courses
              </h2>

              <p className="mt-3 text-slate-500">
                Learn from the best instructors in the industry.
              </p>
            </div>

            <div className="grid gap-8 md:grid-cols-3">

              {courseData.map((course) => (
                <div
                  key={course.course_Name}
                  className="overflow-hidden rounded-2xl border border-slate-100 bg-white transition hover:-translate-y-1 hover:shadow-xl"
                >

                  <div className={`flex h-48 items-center justify-center ${course.color}`}>
                    <span className="text-7xl">{course.image}</span>
                  </div>

                  <div className="p-6">

                    <span className="rounded-full bg-indigo-50 px-3 py-1 text-xs font-semibold text-indigo-600">
                      {course.category}
                    </span>

                    <h3 className="mt-4 text-lg font-bold">
                      {course.course_Name}
                    </h3>

                    <p className="mt-2 text-sm text-slate-500">
                      By {course.instructor}
                    </p>

                    <div className="mt-4 flex justify-between text-sm">
                      <span>⭐ {course.rating}</span>
                      <span className="text-slate-500">
                        👥 {course.students} Students
                      </span>
                    </div>

                    <div className="mt-5 flex items-center justify-between border-t border-slate-100 pt-5">

                      <span className="text-xl font-bold text-indigo-600">
                        {course.price} EGP
                      </span>

                      <Link
                        href={`/courses/details/${course.course_Id}`}
                        className="rounded-lg bg-indigo-600 px-4 py-2 text-sm font-semibold text-white hover:bg-indigo-700"
                      >
                        View Course
                      </Link>

                    </div>

                  </div>

                </div>
              ))}

            </div>

          </div>
        </section>
    )
}