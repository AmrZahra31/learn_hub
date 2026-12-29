"use client";

import Link from "next/link";
import { useState } from "react";
import type { SubmitEvent } from "react";

export default function ForgetPasswordDetailsPage() {
  const [email, setEmail] = useState("");
  const [isSubmitted, setIsSubmitted] = useState(false);
  const [loading, setLoading] = useState(false);

  const handleSubmit = async (e: SubmitEvent<HTMLFormElement>) => {
    e.preventDefault();

    setLoading(true);

    // Later: Connect with ASP.NET Core Forgot Password API

    await new Promise((resolve) => setTimeout(resolve, 1000));

    setLoading(false);
    setIsSubmitted(true);
  };

  return (
    <main className="flex min-h-screen items-center justify-center bg-slate-50 px-5 py-12">

      <div className="w-full max-w-md rounded-3xl border border-slate-100 bg-white p-8 shadow-xl md:p-10">

        {/* Logo */}
        <Link
          href="/"
          className="text-2xl font-bold text-blue-600"
        >
          EduPlatform
        </Link>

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

            <form onSubmit={handleSubmit} className="mt-8 space-y-6">

              <div>
                <label className="mb-2 block font-medium text-slate-700">
                  Email Address
                </label>

                <input
                  type="email"
                  value={email}
                  onChange={(e) => setEmail(e.target.value)}
                  placeholder="example@email.com"
                  required
                  className="w-full rounded-xl border border-slate-200 px-4 py-3 outline-none transition focus:border-blue-500 focus:ring-2 focus:ring-blue-100"
                />
              </div>

              <button
                type="submit"
                disabled={loading}
                className="w-full rounded-xl bg-blue-600 py-3.5 font-semibold text-white transition hover:bg-blue-700 disabled:cursor-not-allowed disabled:opacity-60"
              >
                {loading ? "Sending..." : "Send Reset Link"}
              </button>

            </form>

          </>

        ) : (

          <div className="py-10 text-center">

            <div className="mx-auto flex h-20 w-20 items-center justify-center rounded-full bg-green-50 text-4xl">
              ✓
            </div>

            <h1 className="mt-7 text-2xl font-bold text-slate-900">
              Check Your Email
            </h1>

            <p className="mt-4 leading-7 text-slate-500">
              If an account exists for{" "}
              <span className="font-semibold text-slate-800">
                {email}
              </span>
              , you will receive password reset instructions.
            </p>

            <button
              onClick={() => setIsSubmitted(false)}
              className="mt-6 font-semibold text-blue-600 hover:underline"
            >
              Try another email
            </button>

          </div>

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