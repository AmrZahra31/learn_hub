import { QuestionType } from "@/types"
import { Dispatch,SetStateAction } from "react"
import CloseItem from "./CloseItem"
type Props={
    setIsClose: Dispatch<SetStateAction<boolean>>
    timeLeft: number
    isSubmitted: boolean
    isClose: boolean
    Questions: QuestionType[]
    SetQues: Dispatch<SetStateAction<number>>
    OnCloseQuiz: () => void
    numQues: number
}
export default function QuizHeader({timeLeft,isSubmitted,setIsClose,isClose,Questions,SetQues,OnCloseQuiz,numQues}:Props) {
    return (
        <div className="flex flex-col justify-between">
            <div className="flex justify-between shrank-0">

                {/* back */}

                <svg
                    xmlns="http://www.w3.org/2000/svg"
                    viewBox="0 0 24 24"
                    width="32"
                    height="32"
                    fill="none"
                    stroke="#FFFFFF"
                    strokeWidth="1.5"
                    strokeLinecap="round"
                    strokeLinejoin="round"
                    className="inline-block cursor-pointer"
                    onClick={() => setIsClose(true)}
                >
                    <path d="M15 18L9 12L15 6" />
                </svg>

                {/* timer */}
                <div className="flex gap-2 bg-amber-300 text-xl rounded-md px-7  shadow-[0_0_14px_rgba(255,255,0,1)] items-center mb-4 py-[3px]">
                    <svg
                        xmlns="http://www.w3.org/2000/svg"
                        width="24"
                        height="24"
                        viewBox="0 0 24 24"
                        fill="none"
                        stroke="currentColor"
                        strokeWidth="1.5"
                        strokeLinecap="round"
                        strokeLinejoin="round"
                        className="w-6 h-6 text-white"
                    >
                        <circle opacity="0.5" cx="12" cy="13" r="9" />
                        <path d="M12 9V13L14.5 15.5" />
                        <path d="M3.5 4.5L7.50002 2" />
                        <path d="M20.5 4.5L16.5 2" />
                    </svg>
                    <div className="text-white">
                        {Math.floor(timeLeft / 60)}:
                        {String(timeLeft % 60).padStart(2, "0")}
                    </div>
                </div>

                {/* close Quiz */}
                <svg
                    fill="#ffffffff"
                    viewBox="0 0 460.775 460.775"
                    width="24"
                    height="24"
                    xmlns="http://www.w3.org/2000/svg"
                    className="inline-block p-1 cursor-pointer"
                    onClick={() => setIsClose(true)}
                >
                    <path d="M285.08,230.397L456.218,59.27c6.076-6.077,6.076-15.911,0-21.986L423.511,4.565c-2.913-2.911-6.866-4.55-10.992-4.55c-4.127,0-8.08,1.639-10.993,4.55l-171.138,171.14L59.25,4.565c-2.913-2.911-6.866-4.55-10.993-4.55c-4.126,0-8.08,1.639-10.992,4.55L4.558,37.284c-6.077,6.075-6.077,15.909,0,21.986l171.138,171.128L4.575,401.505c-6.074,6.077-6.074,15.911,0,21.986l32.709,32.719c2.911,2.911,6.865,4.55,10.992,4.55c4.127,0,8.08-1.639,10.994-4.55l171.117-171.12l171.118,171.12c2.913,2.911,6.866,4.55,10.993,4.55c4.128,0,8.081-1.639,10.992-4.55l32.709-32.719c6.074-6.075,6.074-15.909,0-21.986L285.08,230.397z" />
                </svg>

            </div>

            {isClose && (
                <div className="fixed inset-0 flex items-center justify-center z-100">
                    <CloseItem massege="Are you sure you want to exit the exam, your answers will be submitted automatically?" handleClick={() => OnCloseQuiz()} cancelhandle={() => setIsClose(false)} />
                </div>
            )

            }
            {isSubmitted && (
                <div className="fixed inset-0 flex items-center justify-center">
                    <div className="flex flex-col items-center gap-4 p-6 bg-amber-700 z-100">
                        <p className="text-green-600 font-semibold">
                            You submitted successfully!
                        </p>
                    </div>
                </div>

            )

            }

            <div className="flex mx-auto items-center gap-1 mb-5">
                {Array.from({ length: Questions.length }, (_, i) => (
                    <p
                        key={i}
                        className={` rounded-full border border-white text-center bg-transparent px-3 py-1 cursor-pointer hover:opacity-40 ${numQues == (i + 1) ? "bg-white text-indigo-600" : "bg-transparent text-white"}`}
                        onClick={() => SetQues(i + 1)}
                    >
                        {i + 1}
                    </p>
                ))
                }
            </div>
        </div>

    )
}