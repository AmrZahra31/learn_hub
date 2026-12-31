import ForgetPasswordDetailsPage from "@/component/ForgetPassword/ForgetPasswordDetailsPage"
import type { Metadata } from "next";

export const metadata: Metadata = {
  title: "Forget password",
};
export default function ForgotPasswordPage() {
  return(
    <ForgetPasswordDetailsPage />
  )
}