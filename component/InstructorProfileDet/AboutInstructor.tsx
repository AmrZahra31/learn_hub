import { InstructorType } from "@/types"
import Image from "next/image"
import Link from "next/link"
type Props={
    instructor: InstructorType
}
export default function AboutInstructor({instructor}:Props){
    return(
        <>
            <div className="bg-white rounded-2xl p-7 shadow-sm border border-slate-100">
              <h2 className="text-2xl font-bold text-slate-800">
                About Instructor
              </h2>

              <p className="mt-4 text-slate-600 leading-8">
                {instructor.description}
              </p>
            </div>

            {/* Skills */}
            <div className="bg-white rounded-2xl p-7 shadow-sm border border-slate-100">
              <h2 className="text-2xl font-bold text-slate-800">
                Skills & Expertise
              </h2>

              <div className="flex flex-wrap gap-3 mt-5">
                {instructor.skills.map((skill) => (
                  <span
                    key={skill}
                    className="px-4 py-2 rounded-lg bg-blue-50 text-blue-700 font-medium text-sm"
                  >
                    {skill}
                  </span>
                ))}
              </div>
            </div>

            {/* Courses */}
            <div>
              <h2 className="text-2xl font-bold text-slate-800 mb-6">
                Courses by {instructor.name}
              </h2>

              {instructor.coursesList.length > 0 ? (
                <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                  {instructor.coursesList.map((course) => (
                    <div
                      key={course.course_Id}
                      className="bg-white rounded-2xl overflow-hidden border border-slate-100 shadow-sm hover:shadow-lg transition"
                    >
                      {course.image.startsWith("http")?
                      (
                        <Image
                        loading="lazy"
                        width={44}
                        height={44}
                        src={course.image}
                        alt={course.course_Name}
                        className="w-full h-44 object-cover"
                      />
                      ):(
                        <div className="flex h-22 items-center justify-center bg-gray-500"> 
                          {course.image}
                        </div>
                      )}
                      

                      <div className="p-5">
                        <span className="text-sm text-blue-600 font-semibold">
                          {course.category}
                        </span>

                        <h3 className="text-lg font-bold text-slate-800 mt-2">
                          {course.course_Name}
                        </h3>

                        <div className="flex justify-between text-sm text-slate-500 mt-4">
                          <span>⭐ {course.rating}</span>
                          <span>{course.students.toLocaleString()} Students</span>
                        </div>

                        <div className="flex justify-between items-center mt-5">
                          <span className="text-xl font-bold text-blue-600">
                            {course.price} EGP
                          </span>

                          <Link
                            href={course.courseLink}
                            className="text-sm font-semibold text-blue-600 hover:text-blue-800"
                          >
                            View Course →
                          </Link>
                        </div>
                      </div>
                    </div>
                  ))}
                </div>
              ) : (
                <div className="bg-white rounded-2xl p-8 text-center text-slate-500">
                  No courses available yet.
                </div>
              )}
            </div>
        </>
    )
}