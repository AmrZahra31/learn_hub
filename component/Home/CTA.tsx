import Link from "next/link"

type Props={
    title:string,
    description:string,
    navLinkName:string,
    navlink:string
}
export default function CTA({title,description,navLinkName,navlink}:Props){
    return(
        <section className="mx-8 mb-20 rounded-3xl bg-indigo-600 px-8 py-16 text-center text-white md:mx-auto md:max-w-7xl">

          <h2 className="text-3xl font-bold md:text-4xl">
            {title}
          </h2>

          <p className="mx-auto mt-5 max-w-xl text-indigo-100">
            {description}
          </p>

          <Link
            href={`/${navlink}`}
            className="mt-8 inline-block rounded-xl bg-white px-8 py-4 font-bold text-indigo-600 hover:bg-indigo-50"
          >
            {navLinkName}
          </Link>

        </section>

    )
}