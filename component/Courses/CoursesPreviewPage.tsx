"use client";

import Link from "next/link";
import { useMemo, useState } from "react";
import { CourseType } from "@/types";


type Props = {
  categories: string[];
  levels: string[];
  CourseData: CourseType[];
}

export default function CoursesPreviewPage({categories, levels, CourseData}:Props) {
  const [search, setSearch] = useState("");
  const [selectedCategory, setSelectedCategory] = useState("All");
  const [selectedLevel, setSelectedLevel] = useState("All Levels");
  const [sortBy, setSortBy] = useState("popular");

  const filteredCourses = useMemo(() => {
    let result = CourseData.filter((course) => {
      const matchesSearch =
        course.course_Name.toLowerCase().includes(search.toLowerCase()) ||
        course.instructor?.toLowerCase().includes(search.toLowerCase());

      const matchesCategory =
        selectedCategory === "All" ||
        course.category === selectedCategory;

      const matchesLevel =
        selectedLevel === "All Levels" 
        

      return matchesSearch && matchesCategory && matchesLevel;
    });

    if (sortBy === "price-low") {
      result.sort((a, b) => Number(a.price) - Number(b.price));
    } else if (sortBy === "price-high") {
      result.sort((a, b) => Number(b.price) - Number(a.price));
    } else if (sortBy === "rating") {
      result.sort((a, b) => Number(b.rating) - Number(a.rating));
    } else {
      result.sort((a, b) => Number(b.students) - Number(a.students));
    }

    return result;
  }, [search, selectedCategory, selectedLevel, sortBy]);

  return (
    <main className="min-h-screen bg-slate-50">

      {/* Hero */}
      <section className="bg-gradient-to-r from-blue-700 to-indigo-700 px-6 py-20 text-center text-white">

        <span className="rounded-full bg-white/20 px-4 py-2 text-sm">
          Explore Our Courses
        </span>

        <h1 className="mx-auto mt-6 max-w-3xl text-4xl font-bold md:text-5xl">
          Discover Courses That Help You Grow
        </h1>

        <p className="mx-auto mt-5 max-w-2xl text-blue-100">
          Learn new skills, improve your knowledge, and
          achieve your career goals with our expert instructors.
        </p>

        {/* Search */}
        <div className="mx-auto mt-9 flex max-w-2xl overflow-hidden rounded-xl bg-white p-2">
          <input
            type="search"
            value={search}
            onChange={(e) => setSearch(e.target.value)}
            placeholder="Search for courses or instructors..."
            className="min-w-0 flex-1 px-4 text-slate-800 outline-none"
          />

          <button className="rounded-lg bg-blue-600 px-6 py-3 font-semibold text-white hover:bg-blue-700">
            Search
          </button>
        </div>

      </section>

      {/* Courses Section */}
      <section className="mx-auto max-w-7xl px-6 py-16">

        {/* Heading */}
        <div className="mb-10 flex flex-col justify-between gap-5 md:flex-row md:items-center">

          <div>
            <span className="font-semibold text-blue-600">
              OUR COURSES
            </span>

            <h2 className="mt-2 text-3xl font-bold text-slate-900">
              Explore All Courses
            </h2>

            <p className="mt-2 text-slate-500">
              Find the perfect course for your learning journey.
            </p>
          </div>

          {/* Sort */}
          <select
            value={sortBy}
            onChange={(e) => setSortBy(e.target.value)}
            className="rounded-xl border border-slate-200 bg-white px-4 py-3 text-slate-700 outline-none focus:border-blue-500"
          >
            <option value="popular">Most Popular</option>
            <option value="rating">Highest Rated</option>
            <option value="price-low">Price: Low to High</option>
            <option value="price-high">Price: High to Low</option>
          </select>

        </div>

        <div className="grid gap-10 lg:grid-cols-4">

          {/* Sidebar */}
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

          {/* Course Cards */}
          <div className="lg:col-span-3">

            <p className="mb-6 text-slate-500">
              Showing{" "}
              <span className="font-semibold text-slate-900">
                {filteredCourses.length}
              </span>{" "}
              courses
            </p>

            {filteredCourses.length > 0 ? (

              <div className="grid gap-7 sm:grid-cols-2 xl:grid-cols-3">

                {filteredCourses.map((course) => (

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

                ))}

              </div>

            ) : (

              <div className="rounded-2xl bg-white py-20 text-center">
                <div className="text-5xl">🔍</div>

                <h3 className="mt-5 text-xl font-bold text-slate-900">
                  No Courses Found
                </h3>

                <p className="mt-2 text-slate-500">
                  Try changing your search or filters.
                </p>

                <button
                  onClick={() => {
                    setSearch("");
                    setSelectedCategory("All");
                    setSelectedLevel("All Levels");
                  }}
                  className="mt-5 font-semibold text-blue-600 hover:underline"
                >
                  Clear Filters
                </button>
              </div>

            )}

          </div>

        </div>

      </section>

    </main>
  );
}