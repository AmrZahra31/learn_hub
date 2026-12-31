export default function ContactInformation(){
    return(
        <div className="lg:col-span-2">

          <span className="font-semibold text-blue-600">
            CONTACT INFORMATION
          </span>

          <h2 className="mt-4 text-3xl font-bold text-slate-900">
            Let's Start a Conversation
          </h2>

          <p className="mt-5 leading-7 text-slate-500">
            We're always happy to help you. Contact us
            through any of the following channels.
          </p>

          <div className="mt-10 space-y-7">

            <div className="flex items-center gap-4">
              <div className="flex h-14 w-14 items-center justify-center rounded-xl bg-blue-100 text-2xl">
                📧
              </div>

              <div>
                <h3 className="font-bold text-slate-900">
                  Email Us
                </h3>
                <p className="mt-1 text-slate-500">
                  support@example.com
                </p>
              </div>
            </div>

            <div className="flex items-center gap-4">
              <div className="flex h-14 w-14 items-center justify-center rounded-xl bg-blue-100 text-2xl">
                📞
              </div>

              <div>
                <h3 className="font-bold text-slate-900">
                  Call Us
                </h3>
                <p className="mt-1 text-slate-500">
                  +20 100 000 0000
                </p>
              </div>
            </div>

            <div className="flex items-center gap-4">
              <div className="flex h-14 w-14 items-center justify-center rounded-xl bg-blue-100 text-2xl">
                📍
              </div>

              <div>
                <h3 className="font-bold text-slate-900">
                  Our Location
                </h3>
                <p className="mt-1 text-slate-500">
                  Egypt
                </p>
              </div>
            </div>

          </div>
        </div>
    )
}