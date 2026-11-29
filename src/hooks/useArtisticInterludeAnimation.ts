import { useLayoutEffect, useRef, type RefObject } from "react"
import { gsap } from "gsap"
import { useSectionPhase, useSectionStep } from "./useSectionNavigation"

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
  const phase = useSectionPhase()
  const stage = useRef(0)
  const entered = useRef(false)
  const drawings = useRef<gsap.core.Tween[]>([])

  function revealWords() {
    const words = wordRefs.current
    if (!words.length) return

    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) {
      gsap.set(words, { opacity: 1 })
      return
    }

    gsap.to(words, {
      opacity: 1,
      duration: 0.5,
      stagger: 0.16,
      ease: "power1.out"
    })
  }

  useSectionStep(({ direction, axis }) => {
    if (axis !== "vertical" || direction < 0) return false
    if (stage.current === 0) {
      stage.current = 1
      revealWords()
      return true
    }
    return false
  })

  useLayoutEffect(() => {
    const section = sectionRef.current
    const words = wordRefs.current
    const flowers = flowerRefs.current
    if (!section || !words.length || !flowers.length) return

    const context = gsap.context(() => {
      gsap.set(words, { opacity: 0.15 })

      flowers.forEach((flower) => {
        const pathLength = flower.getTotalLength()
        gsap.set(flower, {
          strokeDasharray: pathLength,
          strokeDashoffset: pathLength
        })
      })

      if (stage.current > 0) gsap.set(words, { opacity: 1 })
    }, section)

    return () => {
      drawings.current.forEach((drawing) => drawing.kill())
      drawings.current = []
      context.revert()
    }
  }, [flowerRefs, sectionRef, wordRefs])

  useLayoutEffect(() => {
    const flowers = flowerRefs.current
    if (!flowers.length) return

    if (phase === "before") {
      entered.current = false
      drawings.current.forEach((drawing) => drawing.kill())
      drawings.current = []
      flowers.forEach((flower) => {
        const pathLength = flower.getTotalLength()
        gsap.set(flower, {
          strokeDasharray: pathLength,
          strokeDashoffset: pathLength
        })
      })
      return
    }
    if (phase !== "active") {
      return
    }

    const words = wordRefs.current
    if (entered.current) {
      if (stage.current > 0) gsap.set(words, { opacity: 1 })
      return
    }

    entered.current = true
    const prefersReducedMotion = window.matchMedia(
      "(prefers-reduced-motion: reduce)"
    ).matches

    if (prefersReducedMotion) {
      flowers.forEach((flower) => {
        const pathLength = flower.getTotalLength()
        gsap.set(flower, {
          strokeDasharray: pathLength,
          strokeDashoffset: 0
        })
      })
    } else {
      drawings.current = flowers.map((flower, index) =>
        gsap.to(flower, {
          strokeDashoffset: 0,
          duration: 3.4,
          delay: index * 0.1,
          ease: "power1.inOut"
        })
      )
    }

    if (stage.current > 0) gsap.set(words, { opacity: 1 })
  }, [phase, flowerRefs, wordRefs])
}

export default useArtisticInterludeAnimation
