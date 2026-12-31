"use client";

import Link from "next/link";
import { useState } from "react";
import type { SubmitEvent } from "react";
import Logo from "./Logo";
import ReturnPasswordInformation from "./returnPasswordInformation";
import CheckEmail from "./CheckEmail";

export default function ForgetPasswordDetailsPage() {
  const [email, setEmail] = useState("");
  const [isSubmitted, setIsSubmitted] = useState(false);
  const [loading, setLoading] = useState(false);

  const handleSubmit = async (e: SubmitEvent<HTMLFormElement>) => {
    e.preventDefault();

    setLoading(true);

    // Later: Connect with ASP.NET Core Forgot Password API or any API

    await new Promise((resolve) => setTimeout(resolve, 1000));

    setLoading(false);
    setIsSubmitted(true);
  };

  return (
    <main className="flex min-h-screen items-center justify-center bg-slate-50 px-5 py-12">

      <div className="w-full max-w-md rounded-3xl border border-slate-100 bg-white p-8 shadow-xl md:p-10">

        {/* Logo */}
        <Logo />

        {!isSubmitted ? (

          <>

            {/* Icon */}
            <div className="mt-10 flex h-16 w-16 items-center justify-center rounded-2xl bg-blue-50 text-3xl">
              🔐
            </div>

            <h1 className="mt-7 text-3xl font-bold text-slate-900">
              Forgot Password?
            </h1>

            <p className="mt-4 leading-7 text-slate-500">
              Don't worry! It happens. Enter your email
              address and we'll send you instructions
              to reset your password.
            </p>

            {/* return Password Information */}
            <ReturnPasswordInformation email={email} setEmail={setEmail} loading={loading} handleSubmit={handleSubmit}/>
          </>

        ) : (

          // Check Your Email

          <CheckEmail setIsSubmitted={setIsSubmitted} email={email}/>

        )}

        <div className="mt-8 border-t border-slate-100 pt-6 text-center">

          <Link
            href="/login"
            className="font-semibold text-blue-600 hover:underline"
          >
            ← Back to Login
          </Link>

        </div>

      </div>

    </main>
  );
}