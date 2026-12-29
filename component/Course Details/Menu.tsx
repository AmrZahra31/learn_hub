import ContentSection from "./ContentSection";
import ProgressBar from "./ProgressBar";
import {CourseType} from "@/types"

type Props={
  course_id:number,
  courseData:CourseType[],
  OnOpenQuiz: ()=> void
}

export default function Menu({course_id,courseData,OnOpenQuiz}:Props) {
  return (
    <div id="curriculum" className="flex flex-col gap-3 scroll-mt-4 md:scroll-mt-8">
      <h2 className="font-semibold text-lg pb-10">Topic for This Course</h2>

      <ProgressBar />

      <ContentSection course_id={course_id} courseData={courseData} OnOpenQuiz={OnOpenQuiz}/>
    </div>
  );
}
