"use client";

import Link from "next/link";
import { useMemo, useState } from "react";
import Image from "next/image";
import { InstructorType } from "@/types";

const specialties = [
  "All",
  "Web Development",
  "Programming",
  "UI/UX Design",
  "Business",
  "Digital Marketing",
];

type Props = {
    specialties: string[];
    instructors: InstructorType[];
}

export default function InstructorDetailsPage({specialties,instructors}:Props) {
  const [search, setSearch] = useState("");
  const [selectedSpecialty, setSelectedSpecialty] = useState("All");

  const filteredInstructors = useMemo(() => {
    return instructors.filter((instructor) => {
      const matchesSearch =
        instructor.name.toLowerCase().includes(search.toLowerCase()) ||
        instructor.specialty.toLowerCase().includes(search.toLowerCase());

      const matchesSpecialty =
        selectedSpecialty === "All" ||
        instructor.specialty === selectedSpecialty;

      return matchesSearch && matchesSpecialty;
    });
  }, [search, selectedSpecialty]);

  return (
    <main className="min-h-screen bg-slate-50">

      {/* Hero Section */}
      <section className="bg-gradient-to-r from-blue-700 to-indigo-700 px-6 py-20 text-center text-white">

        <span className="rounded-full bg-white/20 px-4 py-2 text-sm">
          Meet Our Experts
        </span>

        <h1 className="mx-auto mt-6 max-w-3xl text-4xl font-bold md:text-5xl">
          Learn From Experienced Instructors
        </h1>

        <p className="mx-auto mt-5 max-w-2xl leading-7 text-blue-100">
          Discover talented instructors who are passionate
          about sharing their knowledge and helping you succeed.
        </p>

        {/* Search */}
        <div className="mx-auto mt-9 max-w-xl">
          <input
            type="search"
            value={search}
            onChange={(e) => setSearch(e.target.value)}
            placeholder="Search instructors or specialties..."
            className="w-full rounded-xl bg-white px-5 py-4 text-slate-800 outline-none placeholder:text-slate-400 focus:ring-4 focus:ring-blue-300/30"
          />
        </div>

      </section>

      {/* Instructors Section */}
      <section className="mx-auto max-w-7xl px-6 py-16">

        {/* Heading */}
        <div className="mb-10 flex flex-col justify-between gap-5 md:flex-row md:items-center">

          <div>
            <span className="font-semibold text-blue-600">
              OUR INSTRUCTORS
            </span>

            <h2 className="mt-2 text-3xl font-bold text-slate-900">
              Meet Our Instructors
            </h2>

            <p className="mt-3 text-slate-500">
              Find the right expert to guide your learning journey.
            </p>
          </div>

          {/* Specialty Filter */}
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

        </div>

        <p className="mb-7 text-slate-500">
          Showing{" "}
          <span className="font-semibold text-slate-900">
            {filteredInstructors.length}
          </span>{" "}
          instructors
        </p>

        {/* Instructor Cards */}
        {filteredInstructors.length > 0 ? (

          <div className="grid gap-7 sm:grid-cols-2 lg:grid-cols-3">

            {filteredInstructors.map((instructor) => (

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
                        {instructor.students.toLocaleString()}
                      </p>
                      <p className="mt-1 text-xs text-slate-400">
                        Students
                      </p>
                    </div>

                    <div className="border-l border-slate-100 text-center">
                      <p className="text-xl font-bold text-slate-900">
                        {instructor.courses}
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

            ))}

          </div>

        ) : (

          <div className="rounded-2xl bg-white py-20 text-center">

            <div className="text-5xl">🔍</div>

            <h3 className="mt-5 text-xl font-bold text-slate-900">
              No Instructors Found
            </h3>

            <p className="mt-2 text-slate-500">
              Try another name or specialty.
            </p>

            <button
              onClick={() => {
                setSearch("");
                setSelectedSpecialty("All");
              }}
              className="mt-5 font-semibold text-blue-600 hover:underline"
            >
              Clear Filters
            </button>

          </div>

        )}

      </section>

      {/* Become Instructor CTA */}
      <section className="px-6 pb-20">

        <div className="mx-auto max-w-7xl overflow-hidden rounded-3xl bg-gradient-to-r from-blue-700 to-indigo-700 px-8 py-16 text-center text-white">

          <div className="text-5xl">🎓</div>

          <h2 className="mt-6 text-3xl font-bold md:text-4xl">
            Share Your Knowledge With The World
          </h2>

          <p className="mx-auto mt-5 max-w-2xl leading-7 text-blue-100">
            Are you passionate about teaching?
            Join our community of instructors and help students
            achieve their learning goals.
          </p>

          <Link
            href="/register"
            className="mt-8 inline-block rounded-xl bg-white px-8 py-3 font-semibold text-blue-700 transition hover:bg-blue-50"
          >
            Become an Instructor
          </Link>

        </div>

      </section>

    </main>
  );
}