import Header2 from "@/component/comman/Header";
import { Suspense } from "react";
import { Metadata } from "next";
import HerroSection from "@/component/Home/HerroSection";
import CategoriesSection from "@/component/Home/Categories";
import FeaturedCourses from "@/component/Home/FeaturedCourses";
import WhyChooseUsSection from "@/component/Home/WhyChooseUs";
import CTA from "@/component/comman/CTA";

export const metadata : Metadata={
  title: "Home"
}


export default function CoursePage() {
  return (
    <div>
      <Suspense fallback={<div>loading</div>}>
        <Header2 text="" />
      </Suspense>
      
      <main className="min-h-screen bg-slate-50 text-slate-900">

        {/* Hero Section */}
        <HerroSection />


        <CategoriesSection />


        {/* Featured Courses */}
        <FeaturedCourses />


        {/* Why Choose Us */}
        <WhyChooseUsSection />


        {/* CTA */}
        <CTA navlink="register" title="Ready to Start Learning?" description="Join thousands of learners and start building your future today." navLinkName="Join Us Now →"/>

        

      </main>
    </div>
  )
}