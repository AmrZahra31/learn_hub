"use client";

import { useMemo, useState } from "react";
import { InstructorType } from "@/types";
import HerroSection from "./HerroSection";
import Heading from "../comman/Heading";
import SpecialtyFilter from "./SpecialtyFilter";
import InstructorCard from "./InstructorCard";
import NotFoundedSearch from "../comman/NotFoundedSearch";
import CTA from "../comman/CTA";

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
      <HerroSection search={search} setSearch={setSearch}/>

      {/* Instructors Section */}
      <section className="mx-auto max-w-7xl px-6 py-16">

        {/* Heading */}
        <div className="mb-10 flex flex-col justify-between gap-5 md:flex-row md:items-center">

          <Heading title="OUR INSTRUCTORS" head="Meet Our Instructors" description="Find the right expert to guide your learning journey."/>

          {/* Specialty Filter */}
          <SpecialtyFilter specialties={specialties} selectedSpecialty={selectedSpecialty} setSelectedSpecialty={setSelectedSpecialty}/>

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

              <InstructorCard key={instructor.id} instructor={instructor}/>

            ))}

          </div>

        ) : (

          <NotFoundedSearch title="No Instructors Found" head="Try another name or specialty." setSearch={setSearch} setSelectedCategory={setSelectedSpecialty}/>

        )}

      </section>

      {/* Become Instructor CTA */}
      <section className="px-6 pb-20">

        <div className="mx-auto max-w-7xl overflow-hidden rounded-3xl bg-gradient-to-r from-blue-700 to-indigo-700 px-8 py-16 text-center text-white">

          <div className="text-5xl">🎓</div>

          <CTA title="Share Your Knowledge With The World" description="Are you passionate about teaching?
            Join our community of instructors and help students
            achieve their learning goals." navLinkName="Become an Instructor" navlink="register"/>

        </div>

      </section>

    </main>
  );
}