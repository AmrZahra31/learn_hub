"use client";

import Link from "next/link";
import { useState } from "react";
import type { ChangeEvent, SubmitEvent } from "react";

interface LoginFormData {
  email: string;
  password: string;
}


export default function LoginDetailsPage() {
  const [formData, setFormData] = useState<LoginFormData>({
    email: "",
    password: "",
  });

  const [showPassword, setShowPassword] = useState(false);

  const handleChange = (e: ChangeEvent<HTMLInputElement>) => {
    const { name, value } = e.target;

    setFormData((prev) => ({
      ...prev,
      [name]: value,
    }));
  };

  const handleSubmit = (e: SubmitEvent<HTMLFormElement>) => {
    e.preventDefault();

    console.log(formData);

    // Later: Connect with ASP.NET Core Login API
  };

  return (
    <main className="flex min-h-screen items-center justify-center bg-slate-50 px-5 py-12">

      <div className="grid w-full max-w-5xl overflow-hidden rounded-3xl bg-white shadow-xl md:grid-cols-2">

        {/* Left Section */}
        <div className="hidden flex-col justify-center bg-gradient-to-br from-blue-700 to-indigo-800 p-12 text-white md:flex">

          <Link href="/" className="text-2xl font-bold">
            EduPlatform
          </Link>

          <div className="my-auto">
            <div className="text-7xl">🎓</div>

            <h1 className="mt-8 text-4xl font-bold leading-tight">
              Welcome Back!
            </h1>

            <p className="mt-5 leading-8 text-blue-100">
              Continue your learning journey and discover
              new opportunities to grow your skills.
            </p>
          </div>

          <p className="text-sm text-blue-200">
            Learn. Grow. Succeed.
          </p>
        </div>

        {/* Right Section */}
        <div className="p-8 md:p-12">

          <Link
            href="/"
            className="text-xl font-bold text-blue-600 md:hidden"
          >
            EduPlatform
          </Link>

          <div className="mt-8 md:mt-4">

            <h2 className="text-3xl font-bold text-slate-900">
              Login to Your Account
            </h2>

            <p className="mt-3 text-slate-500">
              Welcome back! Please enter your details.
            </p>

          </div>

          <form onSubmit={handleSubmit} className="mt-9 space-y-6">

            {/* Email */}
            <div>
              <label className="mb-2 block font-medium text-slate-700">
                Email Address
              </label>

              <input
                type="email"
                name="email"
                value={formData.email}
                onChange={handleChange}
                placeholder="example@email.com"
                required
                className="w-full rounded-xl border border-slate-200 px-4 py-3 outline-none transition focus:border-blue-500 focus:ring-2 focus:ring-blue-100"
              />
            </div>

            {/* Password */}
            <div>
              <div className="mb-2 flex justify-between">
                <label className="font-medium text-slate-700">
                  Password
                </label>

                <Link
                  href="/forgotPassword"
                  className="text-sm font-medium text-blue-600 hover:underline"
                >
                  Forgot Password?
                </Link>
              </div>

              <div className="relative">
                <input
                  type={showPassword ? "text" : "password"}
                  name="password"
                  value={formData.password}
                  onChange={handleChange}
                  placeholder="Enter your password"
                  required
                  className="w-full rounded-xl border border-slate-200 px-4 py-3 pr-16 outline-none transition focus:border-blue-500 focus:ring-2 focus:ring-blue-100"
                />

                <button
                  type="button"
                  onClick={() => setShowPassword(!showPassword)}
                  className="absolute right-4 top-1/2 -translate-y-1/2 text-sm font-medium text-blue-600"
                >
                  {showPassword ? "Hide" : "Show"}
                </button>
              </div>
            </div>

            {/* Remember Me */}
            <div className="flex items-center gap-2">
              <input
                type="checkbox"
                id="remember"
                className="h-4 w-4 accent-blue-600"
              />

              <label htmlFor="remember" className="text-sm text-slate-600">
                Remember me
              </label>
            </div>

            <button
              type="submit"
              className="w-full rounded-xl bg-blue-600 py-3.5 font-semibold text-white transition hover:bg-blue-700"
            >
              Login
            </button>

          </form>

          <p className="mt-8 text-center text-slate-500">
            Don't have an account?{" "}
            <Link
              href="/register"
              className="font-semibold text-blue-600 hover:underline"
            >
              Create Account
            </Link>
          </p>

        </div>
      </div>
    </main>
  );
}