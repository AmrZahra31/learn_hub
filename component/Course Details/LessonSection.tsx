import { Lesson } from "@/types";
import React from "react";
import Image from "next/image";

type Props = {
  lesson:Lesson,
  OnOpenQuiz: ()=> void
}

export default function LessonSection({lesson, OnOpenQuiz} : Props)
{
  return(
      <React.Fragment key={lesson.id}>
          <div className="flex justify-between items-center">
            <div onClick={()=>lesson.type=='quiz'?OnOpenQuiz():"none"} className="flex items-center gap-2 py-3 hover:cursor-pointer hover:opacity-70">
              <svg
                xmlns="http://www.w3.org/2000/svg"
                fill="none"
                viewBox="0 0 24 24"
                strokeWidth="1.5"
                stroke="gray"
                className="size-5"
              >
                <path
                  strokeLinecap="round"
                  strokeLinejoin="round"
                  d="M19.5 14.25v-2.625a3.375 3.375 0 0 0-3.375-3.375h-1.5A1.125 1.125 0 0 1 13.5 7.125v-1.5a3.375 3.375 0 0 0-3.375-3.375H8.25m0 12.75h7.5m-7.5 3H12M10.5 2.25H5.625c-.621 0-1.125.504-1.125 1.125v17.25c0 .621.504 1.125 1.125 1.125h12.75c.621 0 1.125-.504 1.125-1.125V11.25a9 9 0 0 0-9-9Z"
              />
              </svg>
              <span className="capitalize">{lesson.title}</span>
            </div>
            {lesson.type == 'video' && lesson.isLocked &&(
              <Image src="/lock.svg" alt="Lock" width={5} height={5} className="h-5 w-5" loading="lazy" />)
            }

            {lesson.type == 'quiz' &&(
              <div className="flex flex-wrap gap-1 justify-end">
                <span className="bg-green-300/10 text-green-500/80 px-1 pb-1 text-sm">{lesson.numberOfQuestions}</span>
                <span className="bg-red-300/10 text-red-500/80 px-1 pb-1 text-sm">{lesson.duration}</span>
              </div>
            )
            }

          </div>
    
          <p className="bg-gray-300/50 w-full h-[1px]"></p>
          </React.Fragment>
  )
}