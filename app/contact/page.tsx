
import ContactDetailsPage from "@/component/Contact/ContactDetailsPage"
import type { Metadata } from "next";

export const metadata: Metadata = {
  title: "Contact Us",
};
export default function ContactPage() {
  return(
    <ContactDetailsPage />
  )
}