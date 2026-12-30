export default function MissionSection(){
    return(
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
    )
}