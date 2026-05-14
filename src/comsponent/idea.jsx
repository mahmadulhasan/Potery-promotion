import { useGSAP } from '@gsap/react'
import gsap from 'gsap'
import { ScrollTrigger } from 'gsap/ScrollTrigger'
import React, { useRef } from 'react'

gsap.registerPlugin(ScrollTrigger)

const Idea = () => {

    const containerRef = useRef(null)
    const scrollRef = useRef(null)

    useGSAP(() => {

        const scrollWidth = scrollRef.current.scrollWidth
        const viewportWidth = window.innerWidth
        const scrollDistance = scrollWidth - viewportWidth

        gsap.to(scrollRef.current, {
            x: -scrollDistance,
            ease: 'none',
            scrollTrigger: {
                trigger: containerRef.current,
                start: 'top top',
                end: `+=${scrollWidth}`, // ✅ dynamic scroll distance
                scrub: true,
                pin: true, // ✅ THIS IS CRITICAL
            }
        })

    })

    return (
        <section ref={containerRef} id='idea' className='w-full flex flex-col py-20 overflow-hidden'>

            <div className="flex flex-col gap-5 w-full px-20 mb-10">
                <span className="bg-amber-500 px-10 py-2 w-fit border ring-6 ring-amber-500">
                    Algo que lo cambia todo
                </span>
                <span className="text-6xl font-bold cormorant text-white">
                    3 Ideas
                </span>
            </div>

            <div
                ref={scrollRef}
                id='scrollidea'
                className="flex gap-10 px-20"
            >
                {[1,2,3].map((item) => (
                    <div key={item} className="w-[800px] h-[80vh] relative overflow-hidden flex-shrink-0">
                        <img
                            src={`/idea${item}.webp`}
                            alt=""
                            className="w-full h-full object-cover"
                        />
                        <span className="absolute bottom-25 left-10 text-sm text-white">
                            Identity · Strategy
                        </span>
                        <span className="absolute bottom-10 left-10 text-5xl text-white">
                            Respect
                        </span>
                    </div>
                ))}

                <div className="w-[400px] p-10 border border-white/10 h-150 flex flex-col flex-shrink-0 justify-end gap-5 mr-20">
                    <span className="text-gray-400 text-sm">All Work</span>
                    <span className="text-gray-400 text-4xl">See More</span>
                    <span className="text-gray-400 text-4xl">→</span>
                </div>
            </div>

        </section>
    )
}

export default Idea