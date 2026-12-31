import { Dispatch,SetStateAction } from "react"

type Props={
    setIsSubmitted:Dispatch<SetStateAction<boolean>>
    email:string
}
export default function CheckEmail({setIsSubmitted,email}:Props){
    return(
        <div className="py-10 text-center">

            <div className="mx-auto flex h-20 w-20 items-center justify-center rounded-full bg-green-50 text-4xl">
              ✓
            </div>

            <h1 className="mt-7 text-2xl font-bold text-slate-900">
              Check Your Email
            </h1>

            <p className="mt-4 leading-7 text-slate-500">
              If an account exists for{" "}
              <span className="font-semibold text-slate-800">
                {email}
              </span>
              , you will receive password reset instructions.
            </p>

            <button
              onClick={() => setIsSubmitted(false)}
              className="mt-6 font-semibold text-blue-600 hover:underline"
            >
              Try another email
            </button>

          </div>
    )
}