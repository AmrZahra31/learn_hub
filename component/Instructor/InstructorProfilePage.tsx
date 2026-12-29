"use client";

import Link from "next/link";
import { useParams } from "next/navigation";
import { InstructorType } from "@/types";
import Image from "next/image";

type Props = {
  instructors: InstructorType[];
}


export default function InstructorProfileDetPage({ instructors }: Props) {
  const params = useParams();
  const id = Number(params.id);

  const instructor = instructors.find((item) => item.id === id);

  if (!instructor) {
    return (
      <main className="min-h-screen bg-slate-50 flex items-center justify-center px-4">
        <div className="text-center">
          <h1 className="text-3xl font-bold text-slate-800">
            Instructor Not Found
          </h1>

          <p className="mt-3 text-slate-500">
            The instructor you are looking for does not exist.
          </p>

          <Link
            href="/instructor"
            className="inline-block mt-6 rounded-xl bg-blue-600 px-6 py-3 text-white font-semibold hover:bg-blue-700 transition"
          >
            Back to Instructors
          </Link>
        </div>
      </main>
    );
  }

  return (
    <main className="min-h-screen bg-slate-50">
      {/* Hero */}
      <section className="bg-gradient-to-r from-blue-700 to-indigo-700 text-white">
        <div className="max-w-7xl mx-auto px-6 py-16">
          <Link
            href="/instructor"
            className="text-blue-100 hover:text-white text-sm"
          >
            ← Back to Instructors
          </Link>

          <div className="mt-10 flex flex-col md:flex-row items-center md:items-start gap-8">
            <Image
              src={instructor.image}
              alt={instructor.name}
              loading="lazy"
              width={36}
              height={36}
              className="w-36 h-36 rounded-2xl object-cover border-4 border-white/30 shadow-xl"
            />

            <div className="text-center md:text-left flex-1">
              <span className="inline-block bg-white/20 px-4 py-1 rounded-full text-sm mb-4">
                {instructor.specialty}
              </span>

              <h1 className="text-3xl md:text-4xl font-bold">
                {instructor.name}
              </h1>

              <p className="mt-3 text-blue-100 max-w-2xl">
                {instructor.description}
              </p>

              <div className="flex flex-wrap justify-center md:justify-start gap-5 mt-6 text-sm text-blue-100">
                <span>📍 {instructor.location}</span>
                <span>⭐ {instructor.rating} Rating</span>
                <span>👨‍🎓 {instructor.students.toLocaleString("en-US")} Students</span>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Content */}
      <section className="max-w-7xl mx-auto px-6 py-12">
        <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">

          {/* Main Content */}
          <div className="lg:col-span-2 space-y-8">

            {/* About */}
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
                      <Image
                        loading="lazy"
                        width={44}
                        height={44}
                        src={course.image}
                        alt={course.course_Name}
                        className="w-full h-44 object-cover"
                      />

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
                            href={`/courses/details/${course.course_Id}`}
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
          </div>

          {/* Sidebar */}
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
                    {instructor.courses}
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
        </div>
      </section>
    </main>
  );
}