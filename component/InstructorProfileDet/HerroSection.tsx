import Link from "next/link"
import Image from "next/image"
import { InstructorType } from "@/types"
type Props={
    instructor: InstructorType
}
export default function HerroSection({instructor}:Props){
    return(
        <section className="bg-gradient-to-r from-blue-700 to-indigo-700 text-white">
        <div className="max-w-7xl mx-auto px-6 py-16">
          <Link
            href="/instructor"
            className="text-blue-100 hover:text-white text-sm"
          >
            ← Back to Instructors
          </Link>

          <div className="mt-10 flex flex-col md:flex-row items-center md:items-start gap-8">
            {
              instructor.image.startsWith("http")?<Image
              src={instructor.image}
              alt={instructor.name}
              loading="lazy"
              width={36}
              height={36}
              className="w-36 h-36 rounded-2xl object-cover border-4 border-white/30 shadow-xl"
            />:(
              <div className="flex items-center object-cover h-36 w-36 text-8xl  rounded-2xl border-4 border-white/30  shadow-xl">
                {instructor.image}
              </div>
              
            )
            }
            

            <div className="text-center md:text-left flex-1">
              <span className="inline-block bg-white/20 px-4 py-1 rounded-full text-sm mb-4">
                {instructor.specialty}
              </span>

              <h1 className="text-3xl md:text-4xl font-bold">
                {instructor.name}
              </h1>

              <p className="mt-3 text-blue-100 max-w-2xl">
                {instructor.description}
              </p>

              <div className="flex flex-wrap justify-center md:justify-start gap-5 mt-6 text-sm text-blue-100">
                <span>📍 {instructor.location}</span>
                <span>⭐ {instructor.rating} Rating</span>
                <span>👨‍🎓 {instructor.students.toLocaleString("en-US")} Students</span>
              </div>
            </div>
          </div>
        </div>
      </section>
    )
}