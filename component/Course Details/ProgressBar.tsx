
export default function ProgressBar() {

  return (
    <div className="w-full bg-gray-200 h-[6px] rounded-xl mb-10">
            <div className="relative w-2/3 h-full bg-[#6ABD8A] rounded-xl">
              <span className="absolute right-0 translate-x-1/2 pt-4 text-xs font-semibold text-[#485293]">63%</span>
              <div className="absolute flex flex-col items-center justify-center right-0 bottom-0 -translate-y-5 translate-x-3 pt-4 w-8 h-8 bg-white rounded-full border-3 border-gray-300">
                <span className="text-[#485293] text-xs w-fit -translate-y-1 font-medium">You</span>
              <div className="translate-y-1 w-0 h-0 border-l-5 border-r-5 border-t-5 border-s-transparent border-e-transparent border-t-gray-300 "></div>    
              </div>
            </div>
          </div>
  )
}