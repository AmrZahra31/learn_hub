
import CoursesPreviewPage from "@/component/Courses/CoursesPreviewPage";
import {courseData} from "@/data";

import type { Metadata } from "next";

export const metadata: Metadata = {
  title: "Courses",
};

const categories = [
  "All",
  "Web Development",
  "Programming",
  "Design",
  "Business",
];

const levels = [
  "All Levels",
  "Beginner",
  "Intermediate",
  "Advanced",
];

export default function CoursesPage() {

   return (
    <CoursesPreviewPage categories={categories} levels={levels} CourseData={courseData}/>
   )
}