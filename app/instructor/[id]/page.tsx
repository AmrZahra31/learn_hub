import InstructorProfileDetPage from "@/component/InstructorProfileDet/InstructorProfilePage"

import { instructors } from "@/data"
import { Suspense } from "react"

export default function InstructorProfilePage() {
  return (
    <Suspense fallback="loading....">
          <InstructorProfileDetPage instructors={instructors}/>
    </Suspense>
  )
} 
  