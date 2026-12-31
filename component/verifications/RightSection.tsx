import Link from "next/link"
type Props={
    title:string
    head:string
    description:string
}
export default function RightSection({title,head,description}:Props){
    return(
        <>
            <Link
            href="/"
            className="text-xl font-bold text-blue-600 md:hidden"
          >
            {title}
          </Link>

          <div className="mt-8 md:mt-4">

            <h2 className="text-3xl font-bold text-slate-900">
              {head}
            </h2>

            <p className="mt-3 text-slate-500">
              {description}
            </p>
            <p className="text-sm text-blue-200">
            Learn. Grow. Succeed.
          </p>
            </div>
        </>
    )
}