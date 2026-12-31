"use client";

import Link from "next/link";
import { useState } from "react";
import type { ChangeEvent, SubmitEvent } from "react";
import HerroSection from "../comman/HerroSection";
import Benefits from "./Benefits";
import { ApplicationType } from "@/types";
import ApplicationForm from "./ApplicationForm";



type Props = {
    initialFormData: ApplicationType;
}

export default function BecomeInstructorDetailsPage({initialFormData}:Props) {
  const [formData, setFormData] = useState<ApplicationType>(initialFormData);
  const [submitted, setSubmitted] = useState(false);
  const [error, setError] = useState("");

  const handleChange = (
    e: ChangeEvent<
      HTMLInputElement | HTMLTextAreaElement | HTMLSelectElement
    >
  ) => {
    const { name, value } = e.target;

    setFormData((prev) => ({
      ...prev,
      [name]: value,
    }));
  };

  const handleSubmit = (e: SubmitEvent<HTMLFormElement>) => {
    e.preventDefault();
    setError("");

    if (formData.bio.trim().length < 50) {
      setError("Your introduction must be at least 50 characters.");
      return;
    }

    // TODO: Send application to ASP.NET Core API.
    console.log("Instructor Application:", formData);

    setSubmitted(true);
  };

  if (submitted) {
    return (
      <main className="min-h-screen bg-slate-50 flex items-center justify-center px-6">
        <div className="bg-white max-w-lg w-full rounded-3xl p-10 text-center shadow-lg border border-slate-100">
          <div className="w-20 h-20 mx-auto rounded-full bg-green-100 flex items-center justify-center text-4xl">
            ✓
          </div>

          <h1 className="text-3xl font-bold text-slate-800 mt-6">
            Application Submitted!
          </h1>

          <p className="text-slate-500 mt-4 leading-7">
            Thank you for your interest in becoming an instructor.
            Our team will review your application and contact you soon.
          </p>

          <Link
            href="/"
            className="inline-block mt-8 bg-blue-600 hover:bg-blue-700 text-white px-8 py-3 rounded-xl font-semibold transition"
          >
            Back to Home
          </Link>
        </div>
      </main>
    );
  }

  return (
    <main className="min-h-screen bg-slate-50">

      {/* Hero */}
      <section className="bg-gradient-to-r from-blue-700 to-indigo-700 text-white">
      <div className="max-w-5xl mx-auto px-6 py-16 text-center">
        <HerroSection title="Share Your Knowledge" head="Become an Instructor" description="Inspire students, share your experience, and turn your knowledge
            into something valuable. Join our community of instructors."/>
      </div>
      </section>

      {/* Benefits */}
      <Benefits />

      {/* Application Form */}
      <ApplicationForm handleChange={handleChange} handleSubmit={handleSubmit} error={error} formData={formData}/>
    </main>
  );
}