
import BecomeInstructorDetailsPage from "@/component/becomeInstractor/become-InstructorPage";

interface ApplicationData {
  fullName: string;
  email: string;
  phone: string;
  specialty: string;
  experience: string;
  bio: string;
  linkedin: string;
  portfolio: string;
}

const initialForm: ApplicationData = {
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