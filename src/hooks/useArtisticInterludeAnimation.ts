import { useLayoutEffect, type RefObject } from "react"
import { gsap } from "gsap"
import { ScrollTrigger } from "gsap/ScrollTrigger"

type ArtisticInterludeRefs = {
  sectionRef: RefObject<HTMLElement | null>
  wordRefs: RefObject<HTMLSpanElement[]>
  flowerRefs: RefObject<SVGPathElement[]>
}

function useArtisticInterludeAnimation({
  sectionRef,
  wordRefs,
  flowerRefs
}: ArtisticInterludeRefs) {
  useLayoutEffect(() => {
    const section = sectionRef.current
    const words = wordRefs.current
    const flowers = flowerRefs.current
    if (!section || !words.length || !flowers.length) return
    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) return

    gsap.registerPlugin(ScrollTrigger)
    const context = gsap.context(() => {
      gsap.set(words, { opacity: 0.15 })
      flowers.forEach((flower) => {
        const pathLength = flower.getTotalLength()
        gsap.set(flower, {
          strokeDasharray: pathLength,
          strokeDashoffset: pathLength
        })
      })
      const reveal = gsap.timeline({ paused: true })
      reveal
        .to(
          words,
          {
            opacity: 1,
            duration: 0.5,
            stagger: 0.16,
            ease: "power1.out"
          },
          0
        )
        .to(
          flowers,
          {
            strokeDashoffset: 0,
            duration: 3.4,
            stagger: 0.1,
            ease: "power1.inOut"
          },
          0
        )

      ScrollTrigger.create({
        trigger: section,
        start: "top bottom",
        once: true,
        onEnter: () => reveal.play()
      })
    }, section)

    return () => context.revert()
  }, [flowerRefs, sectionRef, wordRefs])
}

export default useArtisticInterludeAnimation
