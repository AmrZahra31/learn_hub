type Props={
    title:string,
    head:string,
    description:string
}
export default function HerroSection({title,head,description}:Props){
    return(
        <>
          
          <span className="bg-white/20 px-4 py-2 rounded-full text-sm">
            {title}
          </span>

          <h1 className="text-3xl md:text-5xl font-bold mt-6">
            {head}
          </h1>

          <p className="text-blue-100 mt-5 max-w-2xl mx-auto leading-7">
            {description}
          </p>
        
        </>
        
    )
}