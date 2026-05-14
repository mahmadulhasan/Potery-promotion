const ContactHero = () => {
  return (
    <section className="w-full min-h-screen flex items-center px-6 md:px-16 lg:px-24">

      <div className="max-w-6xl">

        {/* Top small email */}
        <p className="text-[10px] md:text-xs tracking-[0.3em] uppercase text-orange-500 mb-8">
          hello@cerne.studio <span className="text-gray-500 lowercase ml-2">copy</span>
        </p>

        {/* Main Heading */}
        <h1 className="leading-[0.95] font-light tracking-tight">

          <span className="block text-white text-[clamp(40px,8vw,140px)]">
            Something begins
          </span>

          <span className="block text-[clamp(38px,7.5vw,120px)] italic text-gray-400">
            with a{" "}
            <span className="text-orange-500 not-italic">
              conversation
            </span>.
          </span>

        </h1>

        {/* Description */}
        <p className="mt-8 text-gray-400 text-sm md:text-base max-w-md leading-relaxed">
          Tell us what you're working on. We'll respond in less than 24 hours.
        </p>

        {/* Button */}
        <button className="mt-10 bg-amber-500 ring-5 ring-amber-500 border-1 hover:ring-amber-700 hover:bg-amber-700 transition-all duration-300 px-8 py-4 text-sm tracking-[0.3em] uppercase text-black font-medium flex items-center gap-3">
          Write to us
          <span>→</span>
        </button>

      </div>

    </section>
  )
}

export default ContactHero