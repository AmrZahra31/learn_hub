import Link from "next/link"
export default function HerroSection(){
    return(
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
    )
}