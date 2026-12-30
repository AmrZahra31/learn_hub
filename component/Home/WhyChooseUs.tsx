export default function WhyChooseUsSection(){
    return(
        <section className="mx-auto max-w-7xl px-8 py-20">

          <div className="text-center">
            <p className="font-semibold text-indigo-600">
              Why LearnHub?
            </p>

            <h2 className="mt-3 text-3xl font-bold">
              Learn Without Limits
            </h2>
          </div>

          <div className="mt-12 grid gap-8 md:grid-cols-3">

            {[
              ["🎯", "Expert Instructors", "Learn directly from experienced professionals."],
              ["⏰", "Learn Anytime", "Access your courses whenever you want."],
              ["🏆", "Earn Certificates", "Showcase your achievements and skills."],
            ].map(([icon, title, description]) => (

              <div key={title} className="rounded-2xl bg-white p-8 text-center shadow-sm">
                <div className="text-5xl">{icon}</div>
                <h3 className="mt-5 text-xl font-bold">{title}</h3>
                <p className="mt-3 text-slate-500">{description}</p>
              </div>

            ))}

          </div>

        </section>
    )
}