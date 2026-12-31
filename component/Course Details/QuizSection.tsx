"use client"
import { QuestionType } from "@/types"
import { useEffect, useState } from "react"
import QuizHeader from "./QuizHeader"

type Props = {
    courseId: number
    MinQuestions: number
    QuestionData: QuestionType[]
    OnCloseQuiz: () => void
}

export default function QuizSection({ courseId, QuestionData, MinQuestions, OnCloseQuiz }: Props) {

    const [numQues, SetQues] = useState(1);
    const [answers, setAnswers] = useState<Record<number, string>>({})
    const [timeLeft, setTimeLeft] = useState(MinQuestions * 60)
    const [isSubmitted, setIsSubmitted] = useState(false)
    const [isClose, setIsClose] = useState(false)

    const Questions = QuestionData.filter(c => c.courseId == courseId);

    // timer counter
    useEffect(() => {
        if (isSubmitted == true)
            return;
        if (timeLeft <= 0) {
            setIsSubmitted(true);
            return;
        }
        const timer = setInterval(() => {
            setTimeLeft(prev => prev - 1);
            console.log(timeLeft)
        }, 1000)

        return () => clearInterval(timer)
    }, [timeLeft, isSubmitted])

    // Close quiz after successful submission

    useEffect(() => {
        if (!isSubmitted) return;

        const timer = setTimeout(() => {
            OnCloseQuiz()
        }, 2000)

        return () => clearTimeout(timer)
    }, [isSubmitted, OnCloseQuiz])

    return (

        <section className="relative flex flex-col gap-1 bg-linear-to-b from-indigo-700 to-blue-500/30 p-4 w-full max-w-[470px] h-[700px] max-h-[90vh] overflow-hidden rounded-2xl">
            {/* Header */}
            <QuizHeader numQues={numQues} setIsClose={setIsClose} SetQues={SetQues} isSubmitted={isSubmitted} Questions={Questions} OnCloseQuiz={OnCloseQuiz} timeLeft={timeLeft} isClose={isClose}/>



            <div className="absolute left-0 top-32 bottom-5 w-2 bg-white rounded-r-full"></div>
            <div className="absolute right-0 top-32 bottom-5 w-2 bg-white rounded-l-full"></div>

            <div className="flex flex-1 flex-col items-center gap-1">



                <div className="flex flex-1 min-h-0 flex-col bg-white w-full p-5 overflow-y-auto rounded-2xl">
                    {Questions.length == 0 &&
                        (<>
                            <div>Not find questions</div>
                            <button aria-label="Exit from non_data quiz" onClick={OnCloseQuiz} className="text-sky-700 cursor-pointer">Click here to exit</button>
                        </>
                        )
                    }

                    <div className="font-bold mb-4">
                        {Questions.length != 0 && <p className="mb-3">{numQues}.</p>}
                        {(() => {
                            const ques = Questions[numQues - 1]
                            return ques?.question
                        })()
                        }
                    </div>

                    {Questions[numQues - 1]?.answers.map((ans, _i) => (
                        <div key={_i} className="flex flex-1 min-h-0 flex-col gap-1 ">

                            <label className={`flex items-center shadow-[0_0_10px_rgba(0,0,255,0.35)] mb-3 mt-3 rounded-md  cursor-pointer
                                        ${answers[numQues] === ans ? "bg-blue-500/90" : ""}`}>

                                <input type="radio" name={`answer-${numQues}`}
                                    value={ans}
                                    checked={answers[numQues] === ans}
                                    onChange={() => setAnswers(prev => ({
                                        ...prev,
                                        [numQues]: ans
                                    }))}
                                    className="m-4 appearance-none border-1 border-sky-700 rounded-sm w-4 h-4 
                                                   checked:[box-shadow:inset_0_0_0_5px_blue] checked:bg-white  
                                                   cursor-pointer" />

                                <p className="p-4 border-l-2 border-gray-200">{ans}</p>
                            </label>

                        </div>
                    ))

                    }

                    {numQues == Questions.length &&
                        <button aria-label="Submit the quiz" className="bg-amber-700 cursor-pointer px-3 py-1 text-white text-center" onClick={() => setIsClose(true)}>
                            Submit
                        </button>
                    }

                </div>
            </div>

        </section>
    )
}