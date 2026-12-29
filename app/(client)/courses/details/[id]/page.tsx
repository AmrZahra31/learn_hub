import CourseDetails from "@/component/Course Details/CourseDetailsPge";
import { Suspense } from "react";

type Props = {
  params: Promise<{
    id: string;
  }>;
};

export default function CourseDetailsPage({ params }: Props) {
  return (
    <Suspense fallback="loading...">
      <CourseDetails params={params} />
    </Suspense>
  )
}