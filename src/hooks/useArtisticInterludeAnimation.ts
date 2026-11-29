import { useLayoutEffect, useRef, type RefObject } from "react"
import { gsap } from "gsap"
import { useSectionPhase, useSectionStep } from "./useSectionNavigation"

type ArtisticInterludeRefs = {
  sectionRef: RefObject<HTMLElement | null>
  wordRefs: RefObject<HTMLSpanElement[]>
  flowerRefs: RefObject<SVGPathElement[]>
  breezePaths: string[]
}

function startBreeze(
  flowers: SVGPathElement[],
  breezePaths: string[],
  sways: gsap.core.Tween[]
) {
  if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) return
  if (sways.length) return

  flowers.forEach((flower, index) => {
    const breezePath = breezePaths[index]
    if (!breezePath) return
    sways.push(
      gsap.to(flower, {
        attr: { d: breezePath },
        duration: 3.2 + (index % 6) * 0.42,
        delay: (index % 7) * 0.14,
        repeat: -1,
        yoyo: true,
        ease: "sine.inOut"
      })
    )
  })
}

function useArtisticInterludeAnimation({
  sectionRef,
  wordRefs,
  flowerRefs,
  breezePaths
}: ArtisticInterludeRefs) {
  const phase = useSectionPhase()
  const stage = useRef(0)
  const entered = useRef(false)
  const drawings = useRef<gsap.core.Tween[]>([])
  const sways = useRef<gsap.core.Tween[]>([])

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
    if (stage.current === 1) {
      stage.current = 2
      startBreeze(flowerRefs.current, breezePaths, sways.current)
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
        const length = flower.getTotalLength()
        gsap.set(flower, {
          strokeDasharray: length,
          strokeDashoffset: length
        })
      })

      if (stage.current > 0) gsap.set(words, { opacity: 1 })
    }, section)

    return () => {
      drawings.current.forEach((drawing) => drawing.kill())
      sways.current.forEach((sway) => sway.kill())
      drawings.current = []
      sways.current = []
      context.revert()
    }
  }, [flowerRefs, sectionRef, wordRefs])

  useLayoutEffect(() => {
    if (phase === "before") {
      return
    }
    if (phase !== "active") return

    const words = wordRefs.current
    const flowers = flowerRefs.current
    if (!flowers.length) return

    if (entered.current) {
      if (stage.current > 0) gsap.set(words, { opacity: 1 })
      if (stage.current > 1) startBreeze(flowers, breezePaths, sways.current)
      return
    }

    entered.current = true
    const prefersReducedMotion = window.matchMedia(
      "(prefers-reduced-motion: reduce)"
    ).matches

    if (prefersReducedMotion) {
      gsap.set(flowers, { strokeDashoffset: 0 })
    } else {
      drawings.current = flowers.map((flower, index) =>
        gsap.to(flower, {
          strokeDashoffset: 0,
          duration: 1.7 + (index % 5) * 0.12,
          delay: index * 0.09,
          ease: "power1.inOut"
        })
      )
    }

    if (stage.current > 0) gsap.set(words, { opacity: 1 })
    if (stage.current > 1) startBreeze(flowers, breezePaths, sways.current)
  }, [breezePaths, phase, flowerRefs, wordRefs])
}

export default useArtisticInterludeAnimation
