"use client";

import { useMemo, useState } from "react";
import { CourseType } from "@/types";
import HerroSection from "./HeroSection";
import Heading from "../comman/Heading";
import Sidebar from "./Sidebar";
import CourseCard from "./CourseCard";
import SortCourses from "./SortCourses";
import NotFoundedSearch from "../comman/NotFoundedSearch";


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
      <HerroSection search={search} setSearch={setSearch}/>

      {/* Courses Section */}
      <section className="mx-auto max-w-7xl px-6 py-16">

        {/* Heading */}
        <div className="mb-10 flex flex-col justify-between gap-5 md:flex-row md:items-center">
          <>
          <Heading title="OUR COURSES" head="Explore All Courses" description="Find the perfect course for your learning journey."/>
          <SortCourses sortBy={sortBy} setSortBy={setSortBy}/>
          </>
          
        </div>

        <div className="grid gap-10 lg:grid-cols-4">

          {/* Sidebar */}
          <Sidebar categories={categories} selectedCategory={selectedCategory} setSelectedCategory={setSelectedCategory} levels={levels} selectedLevel={selectedLevel} setSelectedLevel={setSelectedLevel}/>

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

                  <CourseCard key={course.course_Id} course={course}/>

                ))}

              </div>

            ) : (

              <NotFoundedSearch title="No Courses Found" head="Try changing your search or filters." setSearch={setSearch} setSelectedCategory={setSelectedCategory} setSelectedLevel={setSelectedLevel}/>
            )}

          </div>

        </div>

      </section>

    </main>
  );
}