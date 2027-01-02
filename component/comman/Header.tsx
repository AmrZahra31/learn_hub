"use client"

import Link from "next/link";
import { usePathname } from "next/navigation";

type Props ={
  text: string
}

export default function Header2({ text }: Props) {
  const pathname = usePathname()
  const paths = pathname.split('/').filter((path)=>isNaN(Number(path)))

  return(
    <header className="bg-gray-50">
      <nav className="container mx-auto flex flex-col gap-3 py-3 px-2 md:px-4 lg:px-0">
      <div className="flex gap-2 items-center">
        <Link href="/" className={`hover:text-black transition-none md:transition-all md:duration-300 ${pathname === "/" ? "text-black" : "text-gray-500"}`}>
          Home
        </Link>

        {paths.map((path,index)=>{
           const href = "/" + paths.slice(0, index + 1).join("/");
            const isLeast = index == paths.length-1
   
           return (
             <div key={href} className="flex items-center gap-3 text-gray-500 hover:text-black transition-none md:transition-all md:duration-300">
   
              
               {!isLeast ? (
                <>
                  <img src="/arrow.svg" alt="arrow" className="h-4 w-4" loading="lazy" />
                  <Link href={href} className={`hover:text-black text-gray-500 transition-none md:transition-all md:duration-300`}>{path.charAt(0).toUpperCase() + path.slice(1)}</Link>
                </>
                
               ):<div className="flex items-center gap-3 text-black transition-none">
               <img src="/arrow.svg" alt="arrow" className="h-4 w-4" loading="lazy" />
               <Link href={href}>{path == "details"? "Course " +path.charAt(0).toUpperCase() + path.slice(1) : path.charAt(0).toUpperCase() + path.slice(1)}</Link>
             </div>}
   
             </div>
           );
        })}

        
    </div>
      <h1 className="text-2xl font-bold pt-1">{text}</h1>
    </nav>
  
    </header>
    
  )
}