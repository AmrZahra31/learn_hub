
import Link from "next/link";

const features = [
  {
    icon: "🎯",
    title: "Learn at Your Pace",
    description:
      "Access courses anytime and learn at a pace that works best for you.",
  },
  {
    icon: "👨‍🏫",
    title: "Expert Instructors",
    description:
      "Learn from experienced instructors who are passionate about teaching.",
  },
  {
    icon: "🚀",
    title: "Practical Learning",
    description:
      "Build real-world skills through practical lessons and projects.",
  },
  {
    icon: "🏆",
    title: "Achieve Your Goals",
    description:
      "Develop your skills and take the next step in your career.",
  },
];

import type { Metadata } from "next";

export const metadata: Metadata = {
  title: "ِAbout Us",
};

export default function AboutPage() {
  return (
    <main className="min-h-screen bg-slate-50">

      {/* Hero */}
      <section className="bg-gradient-to-r from-blue-700 to-indigo-700 px-6 py-24 text-center text-white">
        <span className="rounded-full bg-white/20 px-4 py-2 text-sm">
          About Our Platform
        </span>

        <h1 className="mx-auto mt-6 max-w-3xl text-4xl font-bold leading-tight md:text-6xl">
          Empowering People Through Quality Education
        </h1>

        <p className="mx-auto mt-6 max-w-2xl text-lg text-blue-100">
          We believe that education should be accessible to everyone.
          Our platform connects learners with expert instructors
          to help them achieve their goals.
        </p>

        <Link
          href="/courses"
          className="mt-8 inline-block rounded-xl bg-white px-8 py-3 font-semibold text-blue-700 transition hover:bg-blue-50"
        >
          Explore Courses
        </Link>
      </section>

      {/* Mission */}
      <section className="mx-auto grid max-w-7xl items-center gap-12 px-6 py-20 md:grid-cols-2">

        <div>
          <span className="font-semibold text-blue-600">
            WHO WE ARE
          </span>

          <h2 className="mt-4 text-3xl font-bold text-slate-900 md:text-4xl">
            Making Learning Simple, Accessible, and Effective
          </h2>

          <p className="mt-6 leading-8 text-slate-600">
            Our platform is designed to make online learning
            an enjoyable and effective experience. We bring
            together students and instructors in one place,
            providing high-quality educational content.
          </p>

          <p className="mt-4 leading-8 text-slate-600">
            Whether you want to learn a new skill, improve
            your knowledge, or advance your career, we are
            here to support your journey.
          </p>
        </div>

        <div className="flex min-h-80 items-center justify-center rounded-3xl bg-blue-100 p-10">
          <div className="text-center">
            <div className="text-8xl">🎓</div>
            <h3 className="mt-5 text-2xl font-bold text-blue-900">
              Learn. Grow. Succeed.
            </h3>
            <p className="mt-3 text-blue-700">
              Your journey starts here.
            </p>
          </div>
        </div>
      </section>

      {/* Features */}
      <section className="bg-white px-6 py-20">
        <div className="mx-auto max-w-7xl">

          <div className="text-center">
            <span className="font-semibold text-blue-600">
              WHY CHOOSE US
            </span>

            <h2 className="mt-3 text-3xl font-bold text-slate-900 md:text-4xl">
              Everything You Need to Grow
            </h2>

            <p className="mx-auto mt-4 max-w-xl text-slate-500">
              We provide the tools and resources you need
              to make your learning experience successful.
            </p>
          </div>

          <div className="mt-14 grid gap-7 sm:grid-cols-2 lg:grid-cols-4">
            {features.map((feature) => (
              <div
                key={feature.title}
                className="rounded-2xl border border-slate-100 bg-slate-50 p-7 transition hover:-translate-y-2 hover:shadow-xl"
              >
                <div className="text-4xl">{feature.icon}</div>

                <h3 className="mt-5 text-xl font-bold text-slate-900">
                  {feature.title}
                </h3>

                <p className="mt-3 leading-7 text-slate-500">
                  {feature.description}
                </p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* CTA */}
      <section className="px-6 py-20">
        <div className="mx-auto max-w-5xl rounded-3xl bg-blue-700 px-8 py-14 text-center text-white">
          <h2 className="text-3xl font-bold md:text-4xl">
            Ready to Start Learning?
          </h2>

          <p className="mx-auto mt-4 max-w-xl text-blue-100">
            Discover courses that match your interests
            and start building your future today.
          </p>

          <Link
            href="/courses"
            className="mt-8 inline-block rounded-xl bg-white px-8 py-3 font-semibold text-blue-700 hover:bg-blue-50"
          >
            Browse Courses
          </Link>
        </div>
      </section>

       

    </main>
  );
}
