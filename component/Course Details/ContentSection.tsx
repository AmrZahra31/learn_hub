"use client";

import LessonSection from "./LessonSection";
import {CourseType} from "@/types"
import Line from "./Line";
import { useState } from "react";
import Image from "next/image";

type Props={
course_id:number,
courseData:CourseType[],
OnOpenQuiz: ()=> void
}

export default function ContentSection({course_id,courseData, OnOpenQuiz}:Props) {
  const [WeekId, setWeekId] = useState<number | null>(null);
  const course = courseData?.find((course) => course.course_Id == course_id )
  return (
    <div className="flex flex-col gap-10">
      <div className="hidden md:block">
        { course?.weeks?.map((week) => (
          <section
            key={week._id}
            className="flex flex-col py-7 px-3 border-1 border-gray-300"
          >
            <h2 className="font-medium text-lg pb-2">{week.title}</h2>
            <p className="text-gray-500/80 text-sm pb-5">{week.description}</p>

            <Line />

            {week?.lessons.map((lesson) => (
              <LessonSection key={lesson.id} lesson={lesson} OnOpenQuiz={OnOpenQuiz}/>
            ))}
          </section>
        ))}
      </div>

      <div className="flex flex-col gap-10 md:hidden">
        {course?.weeks?.map((week) => (
          <section
            key={week._id}
            className="flex flex-col py-7 px-3 border-1 border-gray-300"
          >
            <div className="flex justify-between font-medium text-lg pb-2">
              <span>{week.title}</span>
              <button
                type="button"
                onClick={() =>
                  setWeekId(week._id == WeekId ? null : week._id)
                }
              >
                {WeekId != week._id ? (
                  <Image
                    src="/plus.svg"
                    alt="plus"
                    width={25}
                    height={25}
                    className="md:hidden"
                  />
                ) : (
                  <Image
                    src="/minus.svg"
                    alt="minus"
                    width={25}
                    height={25}
                    className="md:hidden"
                  />
                )}
              </button>
            </div>
            <div>
              {WeekId == week._id && (
                <>
                  <p className="text-gray-500/80 text-sm pb-5">
                    {week.description}
                  </p>
                  <Line />
                </>
              )}
            </div>

            {WeekId == week._id &&
              week.lessons.map((lesson) => (
                <LessonSection key={lesson.id} lesson={lesson} OnOpenQuiz={OnOpenQuiz}/>
              ))}
          </section>
        ))}
      </div>
    </div>
  );
}
