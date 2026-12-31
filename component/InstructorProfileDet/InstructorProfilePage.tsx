"use client";

import { useParams } from "next/navigation";
import { InstructorType } from "@/types";
import CTA from "../comman/CTA";
import HerroSection from "./HerroSection";
import AboutInstructor from "./AboutInstructor";
import SidebarInstructor from "./SidebarInstructor";

type Props = {
  instructors: InstructorType[];
}


export default function InstructorProfileDetPage({ instructors }: Props) {
  const params = useParams();
  const id = Number(params.id);

  const instructor = instructors.find((item) => item.id === id);

  if (!instructor) {
    return (
      <main className="min-h-screen bg-slate-50 flex items-center justify-center px-4">
        <div className="text-center">
          <CTA title="Instructor Not Found" description="The instructor you are looking for does not exist." navLinkName="Back to Instructors" navlink="instructor"/>
        </div>
      </main>
    );
  }

  return (
    <main className="min-h-screen bg-slate-50">
      {/* Hero */}
      <HerroSection instructor={instructor}/>

      {/* Content */}
      <section className="max-w-7xl mx-auto px-6 py-12">
        <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">

          {/* Main Content */}
          <div className="lg:col-span-2 space-y-8">

            {/* About */}
            <AboutInstructor instructor={instructor}/>
          </div>

          {/* Sidebar */}
          <SidebarInstructor instructor={instructor}/>
        </div>
      </section>
    </main>
  );
}