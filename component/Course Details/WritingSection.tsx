import Image from "next/image"

type Props={
  pra:{
      defaultText:string;
  massege:string;
  setChange:React.Dispatch<React.SetStateAction<string>>;
  handleClick:(message:string)=>void
  }
  
}
export default function WritingSection({pra}:Props)
{
  return(
    <section>
      <textarea 
                value={pra.massege}
                onChange={(e)=>pra.setChange(e.target.value)}
                placeholder={pra.defaultText}
                rows={5}
                className="w-full bg-white p-4 shadow-[0_0_19px_rgba(0,0,0,0.15)] outline-none rounded-sm resize-none mx-2"
              ></textarea>
      
              <button onClick={()=>pra.handleClick(pra.massege)} className="flex items-center justify-between gap-2 bg-emerald-600/80 text-white w-fit px-7 py-3 rounded-md my-6 hover:cursor-pointer hover:opacity-80 mx-2">
                Submit Review
                <Image
                  src="/arrow.png"
                  alt="arrow"
                  width={6}
                  height={5}
                  className="w-6 h-5"
                />
              </button>
    </section>
  )
}