import RegisterDetailsPage from "@/component/verifications/RegisterDetailsPage"
import type { Metadata } from "next";

export const metadata: Metadata = {
  title: "register",
};
export default function RegisterPage() {
  return(
    <RegisterDetailsPage />
  )
}