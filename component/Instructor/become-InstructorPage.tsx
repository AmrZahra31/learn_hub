"use client";

import Link from "next/link";
import { useState } from "react";
import type { ChangeEvent, SubmitEvent } from "react";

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


type Props = {
    initialFormData: ApplicationData;
}

export default function BecomeInstructorDetailsPage({initialFormData}:Props) {
  const [formData, setFormData] = useState<ApplicationData>(initialFormData);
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
          <span className="bg-white/20 px-4 py-2 rounded-full text-sm">
            Share Your Knowledge
          </span>

          <h1 className="text-3xl md:text-5xl font-bold mt-6">
            Become an Instructor
          </h1>

          <p className="text-blue-100 mt-5 max-w-2xl mx-auto leading-7">
            Inspire students, share your experience, and turn your knowledge
            into something valuable. Join our community of instructors.
          </p>
        </div>
      </section>

      {/* Benefits */}
      <section className="max-w-5xl mx-auto px-6 -mt-8">
        <div className="grid grid-cols-1 md:grid-cols-3 gap-5">
          {[
            {
              icon: "🌍",
              title: "Reach Students",
              description: "Share your knowledge with students everywhere.",
            },
            {
              icon: "💰",
              title: "Earn Income",
              description: "Create courses and earn from your expertise.",
            },
            {
              icon: "🚀",
              title: "Grow Your Career",
              description: "Build your personal brand as an instructor.",
            },
          ].map((benefit) => (
            <div
              key={benefit.title}
              className="bg-white rounded-2xl p-6 shadow-md text-center"
            >
              <div className="text-4xl">{benefit.icon}</div>

              <h3 className="font-bold text-slate-800 mt-4">
                {benefit.title}
              </h3>

              <p className="text-sm text-slate-500 mt-2">
                {benefit.description}
              </p>
            </div>
          ))}
        </div>
      </section>

      {/* Application Form */}
      <section className="max-w-4xl mx-auto px-6 py-16">
        <div className="bg-white rounded-3xl shadow-sm border border-slate-100 p-7 md:p-10">
          <div className="mb-8">
            <h2 className="text-2xl font-bold text-slate-800">
              Instructor Application
            </h2>

            <p className="text-slate-500 mt-2">
              Fill in the information below to apply as an instructor.
            </p>
          </div>

          <form onSubmit={handleSubmit} className="space-y-6">

            {/* Personal Information */}
            <div>
              <h3 className="font-bold text-slate-800 mb-5">
                Personal Information
              </h3>

              <div className="grid grid-cols-1 md:grid-cols-2 gap-5">
                <div>
                  <label className="block text-sm font-semibold text-slate-700 mb-2">
                    Full Name
                  </label>

                  <input
                    type="text"
                    name="fullName"
                    value={formData.fullName}
                    onChange={handleChange}
                    required
                    placeholder="Enter your full name"
                    className="w-full rounded-xl border border-slate-200 px-4 py-3 outline-none focus:border-blue-500 focus:ring-2 focus:ring-blue-100"
                  />
                </div>

                <div>
                  <label className="block text-sm font-semibold text-slate-700 mb-2">
                    Email Address
                  </label>

                  <input
                    type="email"
                    name="email"
                    value={formData.email}
                    onChange={handleChange}
                    required
                    placeholder="example@email.com"
                    className="w-full rounded-xl border border-slate-200 px-4 py-3 outline-none focus:border-blue-500 focus:ring-2 focus:ring-blue-100"
                  />
                </div>

                <div>
                  <label className="block text-sm font-semibold text-slate-700 mb-2">
                    Phone Number
                  </label>

                  <input
                    type="tel"
                    name="phone"
                    value={formData.phone}
                    onChange={handleChange}
                    required
                    placeholder="+20 100 000 0000"
                    className="w-full rounded-xl border border-slate-200 px-4 py-3 outline-none focus:border-blue-500 focus:ring-2 focus:ring-blue-100"
                  />
                </div>

                <div>
                  <label className="block text-sm font-semibold text-slate-700 mb-2">
                    Teaching Experience
                  </label>

                  <select
                    name="experience"
                    value={formData.experience}
                    onChange={handleChange}
                    required
                    className="w-full rounded-xl border border-slate-200 px-4 py-3 outline-none focus:border-blue-500 focus:ring-2 focus:ring-blue-100 bg-white"
                  >
                    <option value="">Select experience</option>
                    <option value="Less than 1 year">Less than 1 year</option>
                    <option value="1-3 years">1-3 years</option>
                    <option value="3-5 years">3-5 years</option>
                    <option value="5+ years">5+ years</option>
                  </select>
                </div>
              </div>
            </div>

            <hr className="border-slate-100" />

            {/* Professional Information */}
            <div>
              <h3 className="font-bold text-slate-800 mb-5">
                Professional Information
              </h3>

              <div className="space-y-5">
                <div>
                  <label className="block text-sm font-semibold text-slate-700 mb-2">
                    Your Specialty
                  </label>

                  <select
                    name="specialty"
                    value={formData.specialty}
                    onChange={handleChange}
                    required
                    className="w-full rounded-xl border border-slate-200 px-4 py-3 outline-none focus:border-blue-500 focus:ring-2 focus:ring-blue-100 bg-white"
                  >
                    <option value="">Select your specialty</option>
                    <option value="Web Development">Web Development</option>
                    <option value="Mobile Development">Mobile Development</option>
                    <option value="Data Science">Data Science</option>
                    <option value="Artificial Intelligence">
                      Artificial Intelligence
                    </option>
                    <option value="UI/UX Design">UI/UX Design</option>
                    <option value="Business">Business</option>
                    <option value="Other">Other</option>
                  </select>
                </div>

                <div>
                  <label className="block text-sm font-semibold text-slate-700 mb-2">
                    About Yourself
                  </label>

                  <textarea
                    name="bio"
                    value={formData.bio}
                    onChange={handleChange}
                    required
                    minLength={50}
                    rows={5}
                    placeholder="Tell us about your experience, skills, and teaching approach..."
                    className="w-full rounded-xl border border-slate-200 px-4 py-3 outline-none focus:border-blue-500 focus:ring-2 focus:ring-blue-100 resize-none"
                  />

                  <p className="text-xs text-slate-400 mt-2">
                    Minimum 50 characters.
                  </p>
                </div>

                <div>
                  <label className="block text-sm font-semibold text-slate-700 mb-2">
                    LinkedIn Profile (Optional)
                  </label>

                  <input
                    type="url"
                    name="linkedin"
                    value={formData.linkedin}
                    onChange={handleChange}
                    placeholder="https://linkedin.com/in/yourprofile"
                    className="w-full rounded-xl border border-slate-200 px-4 py-3 outline-none focus:border-blue-500 focus:ring-2 focus:ring-blue-100"
                  />
                </div>

                <div>
                  <label className="block text-sm font-semibold text-slate-700 mb-2">
                    Portfolio / Website (Optional)
                  </label>

                  <input
                    type="url"
                    name="portfolio"
                    value={formData.portfolio}
                    onChange={handleChange}
                    placeholder="https://yourwebsite.com"
                    className="w-full rounded-xl border border-slate-200 px-4 py-3 outline-none focus:border-blue-500 focus:ring-2 focus:ring-blue-100"
                  />
                </div>
              </div>
            </div>

            {error && (
              <div className="bg-red-50 text-red-600 p-4 rounded-xl text-sm">
                {error}
              </div>
            )}

            <button
              type="submit"
              className="w-full bg-blue-600 hover:bg-blue-700 text-white font-bold py-4 rounded-xl transition shadow-lg shadow-blue-100"
            >
              Submit Application
            </button>

            <p className="text-center text-xs text-slate-400">
              By submitting this application, you agree to our Terms &
              Conditions and Privacy Policy.
            </p>
          </form>
        </div>
      </section>
    </main>
  );
}