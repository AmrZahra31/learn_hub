"use client";
import dynamic from "next/dynamic";
import Image from "next/image";
import { useState, useRef, useEffect, Suspense } from "react";
import {
  CommentData,
  courseData,
  MaterialsData,
  LeaderboardData,
  QuestionData,
} from "@/data";
import VedioPlayer from "./vedioPlayer";
import Menu from "@/component/Course Details/Menu";
import CourseMaterial from "@/component/Course Details/CourseMaterial";
import IconSection from "./IconSection";

const LeaderboardSection = dynamic(()=>import("./LeaderboardSection")) ;
const QuizSection = dynamic(()=> import("./QuizSection")) 
const CommentsSection = dynamic(()=> import("./CommentsSection")) ;
const WritingSection = dynamic(()=>import("./WritingSection"));

type Props={
  CourseName: string
  Course_Id: number
  student_id:number
}

export default function HeroSection({CourseName,Course_Id,student_id}:Props) {

  const [isPlaying, setIsPlaying] = useState(false);
  const [showControls, setShowControls] = useState(false);
  const videoRef = useRef<HTMLVideoElement>(null);
  const timeRef = useRef<ReturnType<typeof setTimeout> | null>(null);
  const [isOpenQuestion, setIsOpenQuestion] = useState(false);
  const [massage, setMasage] = useState("")
  const [isOpenLeaderboared, setIsOpenLeaderboard] = useState(false)
  const [isOpenQuiz,setOpenQuiz] = useState(false)



  const CourseWeeks = courseData.find(c=>c.course_Id==Course_Id)?.weeks?.find(m=>m.lessons)
  const Quiz = CourseWeeks?.lessons.find(m=>m.type=="quiz")
  

  type pra = {
    defaultText: string;
    massege: string;
    setChange: React.Dispatch<React.SetStateAction<string>>;
    handleClick: (message: string) => void
  }

  const prameter: pra = {
    defaultText: "Write a Question",
    massege: massage,
    setChange: setMasage,
    handleClick: (massage) => {
      setMasage("");
      setIsOpenQuestion(false)
      if (massage.length == 0)
        return;
      console.log("You send a Question sucsessfully.")
    }
  }

  type praLeaderboard = {
    CourseName: string
    Course_Id: number
    studentId:number
  }
  const prameterLeaderboard: praLeaderboard = {
    CourseName: CourseName,
    Course_Id: Course_Id,
    studentId: student_id
  }

  const togglePlay = () => {
    const video = videoRef.current;

    if (!video) return;

    if (video.paused) {
      video.play();
    } else {
      video.pause();
    }
  };

  const handleTouch = () => {
    setShowControls(true);

    if (timeRef.current) {
      clearTimeout(timeRef.current);
    }
    timeRef.current = setTimeout(() => {
      setShowControls(false);
    }, 1500);
  };

  useEffect(() => {
    return () => {
      if (timeRef.current) {
        clearTimeout(timeRef.current);
      }
    };
  }, []);

  return (
    <div className="container mx-auto grid grid-cols-1 gap-1 md:gap-10 md:grid-cols-2 lg:grid-cols-3 pt-3 justify-start">
      <link rel="preload" as="image" href="/vedio1-1thumbnail.webp" fetchPriority="high" />
      <div
        data-sticky-player
        className="md:col-span-2 sticky top-0 md:static z-20 bg-background"
      >
        <div
          className="relative w-full aspect-video overflow-hidden"
          onMouseEnter={() => setShowControls(true)}
          onMouseLeave={() => setShowControls(false)}
          onTouchStart={handleTouch}
        >
         
            <VedioPlayer videoRef={videoRef} setIsPlaying={setIsPlaying} courseId={Course_Id} courseData={courseData} />
          

          {(!isPlaying || showControls) && (
            <>
              <div className="absolute inset-0 bg-black/50 rounded-2xl"></div>

              <button
                aria-label={isPlaying ? "Pause video" : "Play video"}
                onClick={togglePlay}
                className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 h-15 w-15 rounded-full bg-white flex items-center justify-center hover:scale-110 cursor-pointer transition-transform duration-300"
              >
                {isPlaying ? (
                  <Image
                    width={32}
                    height={32}
                    src="/pause.svg"
                    alt="pause"
                    className="w-8 h-8 rounded-sm"
                  />
                ) : (
                  <div className="w-0 h-0 border-t-13 border-b-13 border-l-20 border-y-transparent  border-bs-transparent border-red-500 rounded-sm"></div>
                )}
              </button>
            </>
          )}
        </div>
      </div>



      {isOpenQuestion && (
        <Suspense fallback={<p>Loading Quiz...</p>}>
        <div className="fixed inset-0 z-50 flex items-center justify-center bg-black/50" onClick={()=>setIsOpenQuestion(false)}>

          <div className="relative  min-w-[350px] rounded-lg bg-white p-5 shadow-xl"  onClick={(e)=>e.stopPropagation()}>

            <button type="button" aria-label="exit from Question" onClick={()=> setIsOpenQuestion(false)} className="absolute top-3 right-3 text-xl text-gray-500 hover:text-black">
             ✕
            </button>

            <WritingSection pra={prameter} />

          </div>
          
        </div>
        </Suspense>
        
      )}

      {isOpenLeaderboared && (
        <Suspense fallback={<p>Loading Quiz...</p>}>
        <div className="fixed inset-0 z-50 flex items-center justify-center bg-black/50" onClick={()=>setIsOpenLeaderboard(false)}>

          <div className="relative max-w-[350px] bg-white shadow-xl p-5" onClick={(e)=>e.stopPropagation()}>

            <button type="button" aria-label="exit from Leaderboard" className="absolute top-1 right-3 text-gray-500 hover:text-black cursor-pointer" onClick={()=>setIsOpenLeaderboard(false)}>
             ✕
            </button>
          
            <LeaderboardSection pra={prameterLeaderboard} LeaderboardData={LeaderboardData}></LeaderboardSection>

           </div>
        </div>
        </Suspense>
        )}

        {isOpenQuiz && (
          <Suspense fallback={<p>Loading Quiz...</p>}>
          <div className="flex items-center justify-center fixed inset-0 z-50 bg-black/50">
            
            <QuizSection QuestionData={QuestionData} courseId={Course_Id} MinQuestions={parseInt(Quiz?.duration??"0")} OnCloseQuiz={() => setOpenQuiz(false)}/>
           
          </div>
          </Suspense>
        )

        }




      <div className="md:col-span-2 lg:col-span-2">
        <IconSection onOpenQuestion={() => setIsOpenQuestion(!isOpenQuestion)} onOpenLeaderboard={() => setIsOpenLeaderboard(!isOpenLeaderboared)} />
      </div>
      <div className="md:col-span-2 lg:col-span-2">
        <CourseMaterial courseId={Course_Id} MaterialsData={MaterialsData}/>
      </div>

      <div className="md:col-span-2 lg:col-start-3 lg:row-start-1 lg:row-span-4">
        <Menu course_id={Course_Id} courseData={courseData} OnOpenQuiz={()=>setOpenQuiz(!isOpenQuiz)}/>
      </div>

      <div className="md:col-span-2 lg:col-span-2">
        <CommentsSection CommentData={CommentData}/>
      </div>
    </div>
  );
}
