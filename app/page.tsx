import Header2 from "@/component/comman/Header";
import { Suspense } from "react";
import { Metadata } from "next";
import HerroSection from "@/component/Home/HerroSection";
import CategoriesSection from "@/component/Home/Categories";
import FeaturedCourses from "@/component/Home/FeaturedCourses";
import WhyChooseUsSection from "@/component/Home/WhyChooseUs";
import CTA from "@/component/comman/CTA";

export const metadata: Metadata = {
  title: "Home"
}


export default function CoursePage() {
  return (
    <main className="min-h-screen bg-slate-50 text-slate-900">
      <div className="pl-3">
        <Suspense fallback={<div>loading</div>}>
          <Header2 text="" />
        </Suspense>
      </div>


      <section className="min-h-screen bg-slate-50 text-slate-900">



        {/* Hero Section */}
        <HerroSection />


        <CategoriesSection />


        {/* Featured Courses */}
        <FeaturedCourses />


        {/* Why Choose Us */}
        <WhyChooseUsSection />


        {/* CTA */}
        <section className="mx-8 mb-20 rounded-3xl bg-indigo-600 px-8 py-16 text-center text-white md:mx-auto md:max-w-7xl">

          <CTA navlink="register" title="Ready to Start Learning?" description="Join thousands of learners and start building your future today." navLinkName="Join Us Now →" />
        </section>



      </section>
    </main>
  )
}