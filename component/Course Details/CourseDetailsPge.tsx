import Header2 from "@/component/comman/Header";
import HeroSection from "@/component/Course Details/HeroSection";
import { courseData } from "@/data";
import { notFound } from "next/navigation";

export default async function CourseDetails({
  params,
}: {
  params: Promise<{ id: string }>;
}) {
  const { id } = await params;

  const course = courseData.find(
    (course) => course.course_Id === parseInt(id)
  );

  if (!course) {
    notFound();
  }

  const text = course.course_Name;

  return (
    <div className="px-3">
      <Header2 text={text} />

      <HeroSection
        CourseName={text}
        Course_Id={parseInt(id)}
        student_id={1}
      />
    </div>
  );
}