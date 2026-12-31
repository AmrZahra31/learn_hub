export default function Benefits(){
    return(
        <section className="max-w-5xl mx-auto px-6 -mt-8">
        <div className="grid grid-cols-1 md:grid-cols-3 gap-5">
          {[
            {
              icon: "🌍",
              title: "Reach Students",
              description: "Share your knowledge with students everywhere.",
            },
            {
              icon: "💰",
              title: "Earn Income",
              description: "Create courses and earn from your expertise.",
            },
            {
              icon: "🚀",
              title: "Grow Your Career",
              description: "Build your personal brand as an instructor.",
            },
          ].map((benefit) => (
            <div
              key={benefit.title}
              className="bg-white rounded-2xl p-6 shadow-md text-center"
            >
              <div className="text-4xl">{benefit.icon}</div>

              <h3 className="font-bold text-slate-800 mt-4">
                {benefit.title}
              </h3>

              <p className="text-sm text-slate-500 mt-2">
                {benefit.description}
              </p>
            </div>
          ))}
        </div>
      </section>
    )
}