import InstructorDetailsPage from "@/component/Instructor/InstructorDetailsPage"
import {instructors} from "@/data"

const specialties = [
  "All",
  "Web Development",
  "Programming",
  "UI/UX Design",
  "Business",
  "Digital Marketing",
];

import type { Metadata } from "next";

export const metadata: Metadata = {
  title: "instructors",
};

export default function InstructorPage() {
  return(
    <InstructorDetailsPage specialties={specialties} instructors={instructors} />
  )
}