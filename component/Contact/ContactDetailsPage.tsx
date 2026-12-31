"use client";

import { useState } from "react";
import HerroSection from "../comman/HerroSection";
import ContactInformation from "./ContactInformation";
import ContactForm from "./ContactForm";

export default function ContactDetailsPage() {
  const [formData, setFormData] = useState({
    name: "",
    email: "",
    subject: "",
    message: "",
  });

  const handleChange = (e:  React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement>) => {
    setFormData({
      ...formData,
      [e.target.name]: e.target.value,
    });
  };

  const handleSubmit = (e:React.SubmitEvent<HTMLFormElement>) => {
    e.preventDefault();

    console.log(formData);

    alert("Your message has been submitted!");

    setFormData({
      name: "",
      email: "",
      subject: "",
      message: "",
    });
  };

  return (
    <main className="min-h-screen bg-slate-50">

      {/* Hero */}
      <section className="bg-gradient-to-r from-blue-700 to-indigo-700 text-white">
      <div className="max-w-5xl mx-auto px-6 py-16 text-center">
        <HerroSection title="Get In Touch" description="Have a question, suggestion, or need help?
          Our team is ready to assist you." head="We'd Love to Hear From You"/>
        </div>
      </section>

      {/* Contact Content */}
      <section className="mx-auto grid max-w-7xl gap-10 px-6 py-20 lg:grid-cols-5">

        {/* Contact Information */}
        <ContactInformation />

        {/* Contact Form */}
        <ContactForm handleChange={handleChange} handleSubmit={handleSubmit} formData={formData}/>

      </section>

    </main>
  );
}