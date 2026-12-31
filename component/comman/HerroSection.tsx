type Props={
    title:string,
    head:string,
    description:string
}
export default function HerroSection({title,head,description}:Props){
    return(
        <section className="bg-gradient-to-r from-blue-700 to-indigo-700 text-white">
        <div className="max-w-5xl mx-auto px-6 py-16 text-center">
          <span className="bg-white/20 px-4 py-2 rounded-full text-sm">
            {title}
          </span>

          <h1 className="text-3xl md:text-5xl font-bold mt-6">
            {head}
          </h1>

          <p className="text-blue-100 mt-5 max-w-2xl mx-auto leading-7">
            {description}
          </p>
        </div>
      </section>
    )
}