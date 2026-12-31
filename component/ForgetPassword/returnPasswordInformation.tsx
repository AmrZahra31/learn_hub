import { SubmitEvent,Dispatch,SetStateAction } from "react"

type Props={
    handleSubmit:(e: SubmitEvent<HTMLFormElement>) => Promise<void>
    email:string
    setEmail:Dispatch<SetStateAction<string>>
    loading:boolean
}

export default function ReturnPasswordInformation({handleSubmit,email,setEmail,loading}:Props){
    return(
        <form onSubmit={handleSubmit} className="mt-8 space-y-6">

              <div>
                <label className="mb-2 block font-medium text-slate-700">
                  Email Address
                </label>

                <input
                  type="email"
                  value={email}
                  onChange={(e) => setEmail(e.target.value)}
                  placeholder="example@email.com"
                  required
                  className="w-full rounded-xl border border-slate-200 px-4 py-3 outline-none transition focus:border-blue-500 focus:ring-2 focus:ring-blue-100"
                />
              </div>

              <button
                type="submit"
                disabled={loading}
                className="w-full rounded-xl bg-blue-600 py-3.5 font-semibold text-white transition hover:bg-blue-700 disabled:cursor-not-allowed disabled:opacity-60"
              >
                {loading ? "Sending..." : "Send Reset Link"}
              </button>

            </form>
    )
}