import LoginDetailsPage from "@/component/verifications/LoginDetailsPage"
import type { Metadata } from "next";

export const metadata: Metadata = {
  title: "login",
};
export default function LoginPage() {
  return(
    <LoginDetailsPage />
  )
}