import type { Metadata } from "next";
import MissionSection from "@/component/about/MissionSection";
import FeaturesSection from "@/component/about/FeaturesSection";
import CTA from "@/component/comman/CTA";
import HerroSection from "@/component/comman/HerroSection";
import Link from "next/link";
import { features } from "@/data";



export const metadata: Metadata = {
  title: "ِAbout Us",
};

export default function AboutPage() {
  return (
    <main className="min-h-screen bg-slate-50">

      {/* Hero */}
      <section className="bg-gradient-to-r from-blue-700 to-indigo-700 text-white py-16">
      <div className="max-w-5xl mx-auto px-6 py-16 text-center">
          <HerroSection title="About Our Platform" description="We believe that education should be accessible to everyone.
            Our platform connects learners with expert instructors
            to help them achieve their goals." head="Empowering People Through Quality Education"/>
            <Link
            href="/courses"
            className="mt-8 inline-block rounded-xl bg-white px-8 py-3 font-semibold text-blue-700 transition hover:bg-blue-50"
          >
            Explore Courses
          </Link>
        </div>
      </section>

      {/* Mission */}
      <MissionSection />

      {/* Features */}
      <FeaturesSection features={features}/>
      {/* CTA */}
      <section className="mx-8 mb-20 rounded-3xl bg-indigo-600 px-8 py-16 text-center text-white md:mx-auto md:max-w-7xl">

      <CTA title="Ready to Start Learning?" navLinkName="Browse Courses" navlink="courses" description="Discover courses that match your interests
            and start building your future today."/>

      </section>

       

    </main>
  );
}
