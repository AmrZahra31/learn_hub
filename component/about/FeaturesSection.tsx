type Props={
    features:{
        title: string
        icon: string
        description: string
    }[]
}
export default function FeaturesSection({features}:Props){
    return(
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

    )
}