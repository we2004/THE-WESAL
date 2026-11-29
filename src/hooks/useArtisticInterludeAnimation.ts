import { useLayoutEffect, useRef, type RefObject } from "react"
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
  const drawings = useRef<gsap.core.Tween[]>([])
  const trigger = useRef<ScrollTrigger | null>(null)

  useLayoutEffect(() => {
    const section = sectionRef.current
    const words = wordRefs.current
    const flowers = flowerRefs.current
    if (!section || !words.length || !flowers.length) return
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
      reveal.to(words, {
        opacity: 1,
        duration: 0.5,
        stagger: 0.16,
        ease: "power1.out"
      })

      if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) {
        gsap.set(words, { opacity: 1 })
        gsap.set(flowers, { strokeDashoffset: 0 })
      }

      trigger.current = ScrollTrigger.create({
        trigger: section,
        start: "top top",
        end: "+=260%",
        pin: true,
        scrub: 0.55,
        invalidateOnRefresh: true,
        anticipatePin: 1,
        animation: reveal,
        onEnter: () => {
          if (
            window.matchMedia("(prefers-reduced-motion: reduce)").matches ||
            drawings.current.length
          ) {
            return
          }
          drawings.current = flowers.map((flower, index) =>
            gsap.to(flower, {
              strokeDashoffset: 0,
              duration: 3.4,
              delay: index * 0.1,
              ease: "power1.inOut"
            })
          )
        }
      })
    }, section)

    return () => {
      trigger.current?.kill()
      trigger.current = null
      drawings.current.forEach((drawing) => drawing.kill())
      drawings.current = []
      context.revert()
    }
  }, [flowerRefs, sectionRef, wordRefs])
}

export default useArtisticInterludeAnimation
