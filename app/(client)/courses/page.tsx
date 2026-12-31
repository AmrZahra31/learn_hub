
import CoursesPreviewPage from "@/component/Courses/CoursesPreviewPage";
import {courseData} from "@/data";
import {categories} from "@/data";
import levels from "@/data/levels";

import type { Metadata } from "next";

export const metadata: Metadata = {
  title: "Courses",
};


export default function CoursesPage() {

   return (
    <CoursesPreviewPage categories={categories} levels={levels} CourseData={courseData}/>
   )
}