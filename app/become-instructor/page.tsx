
import BecomeInstructorDetailsPage from "@/component/becomeInstractor/become-InstructorPage";
import { ApplicationType } from "@/types";

const initialForm: ApplicationType = {
  fullName: "",
  email: "",
  phone: "",
  specialty: "",
  experience: "",
  bio: "",
  linkedin: "",
  portfolio: "",
};

import type { Metadata } from "next";

export const metadata: Metadata = {
  title: "Become Instructor",
};

export default function BecomeInstructorPage() {
  return (
    <BecomeInstructorDetailsPage initialFormData={initialForm}/>
  )
}