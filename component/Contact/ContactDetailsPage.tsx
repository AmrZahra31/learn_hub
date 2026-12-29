"use client";

import { useState } from "react";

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
      <section className="bg-gradient-to-r from-blue-700 to-indigo-700 px-6 py-20 text-center text-white">

        <span className="rounded-full bg-white/20 px-4 py-2 text-sm">
          Get In Touch
        </span>

        <h1 className="mt-6 text-4xl font-bold md:text-5xl">
          We'd Love to Hear From You
        </h1>

        <p className="mx-auto mt-5 max-w-2xl text-lg text-blue-100">
          Have a question, suggestion, or need help?
          Our team is ready to assist you.
        </p>

      </section>

      {/* Contact Content */}
      <section className="mx-auto grid max-w-7xl gap-10 px-6 py-20 lg:grid-cols-5">

        {/* Contact Information */}
        <div className="lg:col-span-2">

          <span className="font-semibold text-blue-600">
            CONTACT INFORMATION
          </span>

          <h2 className="mt-4 text-3xl font-bold text-slate-900">
            Let's Start a Conversation
          </h2>

          <p className="mt-5 leading-7 text-slate-500">
            We're always happy to help you. Contact us
            through any of the following channels.
          </p>

          <div className="mt-10 space-y-7">

            <div className="flex items-center gap-4">
              <div className="flex h-14 w-14 items-center justify-center rounded-xl bg-blue-100 text-2xl">
                📧
              </div>

              <div>
                <h3 className="font-bold text-slate-900">
                  Email Us
                </h3>
                <p className="mt-1 text-slate-500">
                  support@example.com
                </p>
              </div>
            </div>

            <div className="flex items-center gap-4">
              <div className="flex h-14 w-14 items-center justify-center rounded-xl bg-blue-100 text-2xl">
                📞
              </div>

              <div>
                <h3 className="font-bold text-slate-900">
                  Call Us
                </h3>
                <p className="mt-1 text-slate-500">
                  +20 100 000 0000
                </p>
              </div>
            </div>

            <div className="flex items-center gap-4">
              <div className="flex h-14 w-14 items-center justify-center rounded-xl bg-blue-100 text-2xl">
                📍
              </div>

              <div>
                <h3 className="font-bold text-slate-900">
                  Our Location
                </h3>
                <p className="mt-1 text-slate-500">
                  Egypt
                </p>
              </div>
            </div>

          </div>
        </div>

        {/* Contact Form */}
        <div className="rounded-3xl border border-slate-100 bg-white p-8 shadow-sm lg:col-span-3 md:p-10">

          <h2 className="text-2xl font-bold text-slate-900">
            Send Us a Message
          </h2>

          <p className="mt-2 text-slate-500">
            Fill out the form below and we'll get back to you.
          </p>

          <form onSubmit={handleSubmit} className="mt-8 space-y-6">

            <div className="grid gap-6 md:grid-cols-2">

              <div>
                <label className="mb-2 block font-medium text-slate-700">
                  Full Name
                </label>

                <input
                  type="text"
                  name="name"
                  value={formData.name}
                  onChange={handleChange}
                  placeholder="Enter your name"
                  required
                  className="w-full rounded-xl border border-slate-200 px-4 py-3 outline-none transition focus:border-blue-500 focus:ring-2 focus:ring-blue-100"
                />
              </div>

              <div>
                <label className="mb-2 block font-medium text-slate-700">
                  Email Address
                </label>

                <input
                  type="email"
                  name="email"
                  value={formData.email}
                  onChange={handleChange}
                  placeholder="Enter your email"
                  required
                  className="w-full rounded-xl border border-slate-200 px-4 py-3 outline-none transition focus:border-blue-500 focus:ring-2 focus:ring-blue-100"
                />
              </div>

            </div>

            <div>
              <label className="mb-2 block font-medium text-slate-700">
                Subject
              </label>

              <input
                type="text"
                name="subject"
                value={formData.subject}
                onChange={handleChange}
                placeholder="What is this about?"
                required
                className="w-full rounded-xl border border-slate-200 px-4 py-3 outline-none transition focus:border-blue-500 focus:ring-2 focus:ring-blue-100"
              />
            </div>

            <div>
              <label className="mb-2 block font-medium text-slate-700">
                Your Message
              </label>

              <textarea
                name="message"
                value={formData.message}
                onChange={handleChange}
                placeholder="Write your message here..."
                rows={5}
                required
                className="w-full resize-none rounded-xl border border-slate-200 px-4 py-3 outline-none transition focus:border-blue-500 focus:ring-2 focus:ring-blue-100"
              />
            </div>

            <button
              type="submit"
              className="w-full rounded-xl bg-blue-600 py-4 font-semibold text-white transition hover:bg-blue-700"
            >
              Send Message →
            </button>

          </form>
        </div>

      </section>

    </main>
  );
}