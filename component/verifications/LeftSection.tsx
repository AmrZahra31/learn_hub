import Link from "next/link"
type Props={
    title:string
    head:string
    description:string
} 
export default function LeftSection({title,head,description}:Props){
    return(
        <>
          <Link href="/" className="text-2xl font-bold">
            {title}
          </Link>

          <div className="my-auto">
            <div className="text-7xl">🎓</div>

            <h1 className="mt-8 text-4xl font-bold leading-tight">
              {head}
            </h1>

            <p className="mt-5 leading-8 text-blue-100">
              {description}
            </p>
            </div>
            <p className="text-sm text-blue-200">
            Learn. Grow. Succeed.
          </p>
        </>
    )
}