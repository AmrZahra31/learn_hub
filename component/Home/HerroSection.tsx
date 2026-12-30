import HeroIllustration from "./HeroIllustration";

export default function HerroSection(){
    return(
         
         <section className="mx-auto grid max-w-7xl items-center gap-12 px-8 py-24 md:grid-cols-2">

         <div>
           <span className="inline-block rounded-full bg-indigo-100 px-4 py-2 text-sm font-semibold text-indigo-600">
             🚀 Start learning today
           </span>

           <h2 className="mt-6 text-4xl font-extrabold leading-tight md:text-6xl">
             Learn New Skills.
             <span className="block text-indigo-600">
               Build Your Future.
             </span>
           </h2>

           <p className="mt-6 max-w-lg text-lg leading-relaxed text-slate-500">
             Discover thousands of courses taught by expert instructors
             and take your career to the next level.
           </p>

           <div className="mt-8 flex max-w-lg rounded-xl bg-white p-2 shadow-lg">
             <input
               type="text"
               placeholder="What do you want to learn?"
               className="min-w-0 flex-1 px-4 outline-none"
             />

             <button className="rounded-lg bg-indigo-600 px-6 py-3 text-white hover:bg-indigo-700">
               Search
             </button>
           </div>

           <div className="mt-8 flex gap-8">
             <div>
               <h3 className="text-2xl font-bold">10K+</h3>
               <p className="text-sm text-slate-500">Students</p>
             </div>

             <div>
               <h3 className="text-2xl font-bold">500+</h3>
               <p className="text-sm text-slate-500">Courses</p>
             </div>

             <div>
               <h3 className="text-2xl font-bold">50+</h3>
               <p className="text-sm text-slate-500">Instructors</p>
             </div>
           </div>
         </div>


         <HeroIllustration />

       </section>
    )
}