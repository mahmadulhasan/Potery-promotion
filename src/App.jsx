import React from 'react'
import Hero from './comsponent/Hero'
import gsap from 'gsap'
import { ScrollTrigger } from 'gsap/ScrollTrigger'
import { ScrollSmoother } from 'gsap/ScrollSmoother'
import { useGSAP } from '@gsap/react'
import Idea from './comsponent/idea'
import IdeaText from './comsponent/IdeaText'
import ContactHero from './comsponent/ContactHero '
import Footer from './comsponent/Footer'

// ✅ register plugins OUTSIDE component
gsap.registerPlugin(ScrollTrigger, ScrollSmoother)

const App = () => {

  useGSAP(() => {

    // ✅ Proper ScrollSmoother setup
    const smoother = ScrollSmoother.create({
      wrapper: '#smooth-wrapper',
      content: '#smooth-content',
      smooth: 1,
      effects: true,
      smoothTouch: 0.1,
    })

    // ✅ Animation
    gsap.to('#logotext', {
      top: 5,
      fontSize: '17px',
      scrollTrigger: {
        trigger: '#hero',
        start: "top top",
        end: "bottom 0",
        scrub: true,
      }
    })

    // ✅ cleanup (VERY IMPORTANT)
    return () => {
      smoother.kill()
      ScrollTrigger.getAll().forEach(t => t.kill())
    }

  })

  return (
    <div id="smooth-wrapper" className='relative'>

        <p
          id='logotext'
          className="fixed flex gap-2 items-center top-30 text-3xl left-1/2 -translate-x-1/2 z-[999] font-bold text-white"
        >
          M <div className="h-2 w-2 rounded-full bg-amber-500"></div> STUDIO
        </p>

      <div id="smooth-content" >

        <Hero />
        <Idea />
        <IdeaText />
        <ContactHero />
        <Footer />        

      </div>
    </div>
  )
}

export default App