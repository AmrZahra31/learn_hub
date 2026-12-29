import { RefObject } from "react"
import { CourseType } from "@/types"

type Props={
    videoRef: RefObject<HTMLVideoElement | null>
    setIsPlaying: (x:boolean) => void,
    courseId: number
    courseData: CourseType[]
}
export default function vedioPlayer({videoRef,setIsPlaying,courseId,courseData}:Props){
    return(
        <video
            ref={videoRef}
            preload="metadata"
            playsInline
            poster="/vedio1-1thumbnail.webp"
            onError={(e)=>console.error("Vedio loading error",e.currentTarget.error)}
            onPlay={() => setIsPlaying(true)}
            onPause={() => setIsPlaying(false)}
            className="w-full aspect-video rounded-md"
          >
            
            <source src={`/${courseData.find((obj)=> obj.course_Id == courseId)?.vedio_url}`} type="video/mp4" />
          </video>
    )
}