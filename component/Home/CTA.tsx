import Link from "next/link"

export default function CTA(){
    return(
        <section className="mx-8 mb-20 rounded-3xl bg-indigo-600 px-8 py-16 text-center text-white md:mx-auto md:max-w-7xl">

          <h2 className="text-3xl font-bold md:text-4xl">
            Ready to Start Learning?
          </h2>

          <p className="mx-auto mt-5 max-w-xl text-indigo-100">
            Join thousands of learners and start building your future today.
          </p>

          <Link
            href="/register"
            className="mt-8 inline-block rounded-xl bg-white px-8 py-4 font-bold text-indigo-600 hover:bg-indigo-50"
          >
            Join Us Now →
          </Link>

        </section>

    )
}