import { useGSAP } from '@gsap/react'
import gsap from 'gsap'
import { ScrollTrigger } from 'gsap/ScrollTrigger'
import React from 'react'

const Hero = () => {
    gsap.registerPlugin(ScrollTrigger)

    useGSAP(() => {
        gsap.to('#herobg', {
            y: 400,
            scrollTrigger: {
                trigger: '#hero',
                start: 'top top',
                end: 'bottom 0',
                scrub: true,
            }
        })
    })

    return (
        <section
            id='hero'
            className='w-full h-screen flex flex-col justify-end px-6 md:px-20 pb-10 overflow-hidden relative'
        >

            <img
                id='herobg'
                src="/hero-bg.jpg"
                alt=""
                className="absolute top-0 left-0 w-full h-full object-cover z-0"
            />

            <p className="text-white text-[60px] md:text-[100px] lg:text-[200px] max-w-[800px] leading-[0.85] z-[1] cormorant italic">
                We design from the <span className="text-amber-600">nucleo</span>
            </p>

            <p className="text-gray-300 z-[1]">
                Identity, narrative and craft luxury. <br />
                Barcelona · Madrid · The Andes.
            </p>

        </section>
    )
}

export default Hero
