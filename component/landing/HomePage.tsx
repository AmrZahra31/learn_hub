"use client"

import Header2 from "../comman/Header";
import { useRouter } from "next/navigation";

type Props={
  text:string;
}

  

export default function HomePage({text}:Props){
  
const router = useRouter();
const handleClick = ()=>{
  
  router.push("/courses")
}
  return(
    <div className="text-center">
      <Header2 text={text}/>
      <button onClick={handleClick} className="p-4 bg-red-600 w-fit hover:bg-red-600/60 text-white hover:cursor-pointer m-10">View Course Details</button>
    </div>
  )
}