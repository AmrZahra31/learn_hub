import InstructorDetailsPage from "@/component/Instructor/InstructorDetailsPage"
import {instructors} from "@/data"
import {categories} from "@/data";

import type { Metadata } from "next";

export const metadata: Metadata = {
  title: "instructors",
};

export default function InstructorPage() {
  return(
    <InstructorDetailsPage specialties={categories} instructors={instructors} />
  )
}