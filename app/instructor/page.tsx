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

export default function InstructorPage() {
  return(
    <InstructorDetailsPage specialties={specialties} instructors={instructors} />
  )
}