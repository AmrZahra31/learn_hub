export default function HeroIllustration()
{
    return(
        
        <div className="relative flex min-h-[350px] items-center justify-center rounded-3xl bg-indigo-100 p-10">

        <div className="text-center">
          <div className="text-9xl">👨‍💻</div>

          <div className="mt-6 rounded-2xl bg-white p-5 shadow-xl">
            <p className="font-bold">Your Learning Journey</p>
            <p className="mt-2 text-sm text-slate-500">
              Learn something new every day.
            </p>
          </div>
        </div>

        <div className="absolute right-5 top-8 rounded-xl bg-white p-4 shadow-lg">
          ⭐ 4.9 Rating
        </div>

        <div className="absolute bottom-8 left-5 rounded-xl bg-white p-4 shadow-lg">
          🎓 Keep Growing
        </div>

      </div>
    )
}