
type Props={
    title:string
    head:string
    description:string
}

export default function Heading({title,head,description}:Props){
    return(
        <>
          <div>
            <span className="font-semibold text-blue-600">
              {title}
            </span>

            <h2 className="mt-2 text-3xl font-bold text-slate-900">
              {head}
            </h2>

            <p className="mt-2 text-slate-500">
              {description}
            </p>
          </div>
        </>

    )
}