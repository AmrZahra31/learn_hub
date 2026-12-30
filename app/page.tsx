import Header2 from "@/component/comman/Header";
import Link from "next/link";
import { Suspense } from "react";
import { courseData } from "@/data";

import { Metadata } from "next";

export const metadata : Metadata={
  title: "Home"
}


const categories = [
  { name: "Web Development", icon: "💻", courses: 120 },
  { name: "Data Science", icon: "📊", courses: 85 },
  { name: "UI/UX Design", icon: "🎨", courses: 64 },
  { name: "Business", icon: "📈", courses: 42 },
];





export default function CoursePage() {
  return (
    <div>
      <Suspense fallback={<div>loading</div>}>
        <Header2 text="" />
      </Suspense>
      
      <main className="min-h-screen bg-slate-50 text-slate-900">

       


        {/* Hero Section */}
        <section className="mx-auto grid max-w-7xl items-center gap-12 px-8 py-24 md:grid-cols-2">

          <div>
            <span className="inline-block rounded-full bg-indigo-100 px-4 py-2 text-sm font-semibold text-indigo-600">
              🚀 Start learning today
            </span>

            <h2 className="mt-6 text-4xl font-extrabold leading-tight md:text-6xl">
              Learn New Skills.
              <span className="block text-indigo-600">
                Build Your Future.
              </span>
            </h2>

            <p className="mt-6 max-w-lg text-lg leading-relaxed text-slate-500">
              Discover thousands of courses taught by expert instructors
              and take your career to the next level.
            </p>

            <div className="mt-8 flex max-w-lg rounded-xl bg-white p-2 shadow-lg">
              <input
                type="text"
                placeholder="What do you want to learn?"
                className="min-w-0 flex-1 px-4 outline-none"
              />

              <button className="rounded-lg bg-indigo-600 px-6 py-3 text-white hover:bg-indigo-700">
                Search
              </button>
            </div>

            <div className="mt-8 flex gap-8">
              <div>
                <h3 className="text-2xl font-bold">10K+</h3>
                <p className="text-sm text-slate-500">Students</p>
              </div>

              <div>
                <h3 className="text-2xl font-bold">500+</h3>
                <p className="text-sm text-slate-500">Courses</p>
              </div>

              <div>
                <h3 className="text-2xl font-bold">50+</h3>
                <p className="text-sm text-slate-500">Instructors</p>
              </div>
            </div>
          </div>


          {/* Hero Illustration */}
          <div className="relative flex min-h-[350px] items-center justify-center rounded-3xl bg-indigo-100 p-10">

            <div className="text-center">
              <div className="text-9xl">👨‍💻</div>

              <div className="mt-6 rounded-2xl bg-white p-5 shadow-xl">
                <p className="font-bold">Your Learning Journey</p>
                <p className="mt-2 text-sm text-slate-500">
                  Learn something new every day.
                </p>
              </div>
            </div>

            <div className="absolute right-5 top-8 rounded-xl bg-white p-4 shadow-lg">
              ⭐ 4.9 Rating
            </div>

            <div className="absolute bottom-8 left-5 rounded-xl bg-white p-4 shadow-lg">
              🎓 Keep Growing
            </div>

          </div>

        </section>


        {/* Categories */}
        <section className="mx-auto max-w-7xl px-8 py-16">

          <div className="mb-10 flex items-center justify-between">
            <div>
              <p className="font-semibold text-indigo-600">Explore</p>
              <h2 className="mt-2 text-3xl font-bold">
                Browse Categories
              </h2>
            </div>

            <Link href="/courses" className="font-semibold text-indigo-600">
              View All →
            </Link>
          </div>

          <div className="grid grid-cols-2 gap-5 md:grid-cols-4">

            {categories.map((category) => (
              <div
                key={category.name}
                className="cursor-pointer rounded-2xl border border-slate-100 bg-white p-6 transition hover:-translate-y-1 hover:shadow-xl"
              >
                <div className="text-4xl">{category.icon}</div>

                <h3 className="mt-5 font-bold">
                  {category.name}
                </h3>

                <p className="mt-2 text-sm text-slate-500">
                  {category.courses} Courses
                </p>
              </div>
            ))}

          </div>
        </section>


        {/* Featured Courses */}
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


        {/* Why Choose Us */}
        <section className="mx-auto max-w-7xl px-8 py-20">

          <div className="text-center">
            <p className="font-semibold text-indigo-600">
              Why LearnHub?
            </p>

            <h2 className="mt-3 text-3xl font-bold">
              Learn Without Limits
            </h2>
          </div>

          <div className="mt-12 grid gap-8 md:grid-cols-3">

            {[
              ["🎯", "Expert Instructors", "Learn directly from experienced professionals."],
              ["⏰", "Learn Anytime", "Access your courses whenever you want."],
              ["🏆", "Earn Certificates", "Showcase your achievements and skills."],
            ].map(([icon, title, description]) => (

              <div key={title} className="rounded-2xl bg-white p-8 text-center shadow-sm">
                <div className="text-5xl">{icon}</div>
                <h3 className="mt-5 text-xl font-bold">{title}</h3>
                <p className="mt-3 text-slate-500">{description}</p>
              </div>

            ))}

          </div>

        </section>


        {/* CTA */}
        <section className="mx-8 mb-20 rounded-3xl bg-indigo-600 px-8 py-16 text-center text-white md:mx-auto md:max-w-7xl">

          <h2 className="text-3xl font-bold md:text-4xl">
            Ready to Start Learning?
          </h2>

          <p className="mx-auto mt-5 max-w-xl text-indigo-100">
            Join thousands of learners and start building your future today.
          </p>

          <Link
            href="/register"
            className="mt-8 inline-block rounded-xl bg-white px-8 py-4 font-bold text-indigo-600 hover:bg-indigo-50"
          >
            Join Us Now →
          </Link>

        </section>


        

      </main>
    </div>
  )
}