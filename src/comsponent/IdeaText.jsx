import { useGSAP } from "@gsap/react"
import gsap from "gsap"
import { SplitText } from "gsap/SplitText"

gsap.registerPlugin(SplitText)

const IdeaText = () => {
    useGSAP(()=>{
        const split = new SplitText('#mainheading',{type: 'lines'})
        gsap.from(split.lines,{
            y:100,
            opacity:0,
            duration:1.5,
            stagger:1,
            scrollTrigger:{
                trigger: '#ideatext',
                start: 'top 40%',
                end: 'top 20%',
                scrub: true,
            }
        })
    })
  return (
    <section id="ideatext" className="w-full min-h-[60vh] flex items-center px-6 md:px-16 lg:px-24 border-b-1 border-b-white/20">

      <div className="max-w-5xl">

        {/* Main Heading */}
        <h1 id="mainheading" className="text-white font-light leading-[1.1] tracking-tight whitespace-nowrap" >
          
          <span className="block text-[clamp(28px,5vw,64px)]">
            We work with brands that have something to say.
          </span>

          <span className="block text-gray-400 italic text-[clamp(26px,4.5vw,56px)]">
            They know that design is not decoration,
          </span>

          <span className="block text-[clamp(28px,5vw,64px)]">
            but the visible form of an{" "}
            <span className="text-orange-500">idea</span>.
          </span>

        </h1>

        {/* Small line below */}
        <p className="mt-10 text-xs md:text-sm tracking-[0.3em] text-gray-400 uppercase flex items-center gap-2">
          Learn about the study
          <span className="text-orange-500">→</span>
        </p>

      </div>

    </section>
  )
}

export default IdeaText