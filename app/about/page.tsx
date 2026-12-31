

const features = [
  {
    icon: "🎯",
    title: "Learn at Your Pace",
    description:
      "Access courses anytime and learn at a pace that works best for you.",
  },
  {
    icon: "👨‍🏫",
    title: "Expert Instructors",
    description:
      "Learn from experienced instructors who are passionate about teaching.",
  },
  {
    icon: "🚀",
    title: "Practical Learning",
    description:
      "Build real-world skills through practical lessons and projects.",
  },
  {
    icon: "🏆",
    title: "Achieve Your Goals",
    description:
      "Develop your skills and take the next step in your career.",
  },
];

import type { Metadata } from "next";
import HerroSection from "@/component/about/HerroSection";
import MissionSection from "@/component/about/MissionSection";
import FeaturesSection from "@/component/about/FeaturesSection";
import CTA from "@/component/comman/CTA";

export const metadata: Metadata = {
  title: "ِAbout Us",
};

export default function AboutPage() {
  return (
    <main className="min-h-screen bg-slate-50">

      {/* Hero */}
      <HerroSection />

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
