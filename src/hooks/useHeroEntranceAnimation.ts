import { useLayoutEffect, useState, type RefObject } from "react"
import { gsap } from "gsap"

type HeroEntranceRefs = {
  heroRef: RefObject<HTMLElement | null>
  tileRefs: RefObject<HTMLDivElement[]>
}

function useHeroEntranceAnimation({ heroRef, tileRefs }: HeroEntranceRefs) {
  const prefersReducedMotion =
    typeof window !== "undefined" &&
    window.matchMedia("(prefers-reduced-motion: reduce)").matches
  const [isHeroComplete, setHeroComplete] = useState(prefersReducedMotion)

  useLayoutEffect(() => {
    const hero = heroRef.current
    const tiles = tileRefs.current

    if (prefersReducedMotion || !hero || !tiles.length) return

    const context = gsap.context(() => {
      gsap.set(tiles, { opacity: 0 })
      const timeline = gsap.timeline()

      timeline.to(
        tiles,
        {
          opacity: 1,
          duration: 0.42,
          stagger: 0.07,
          ease: "power1.out",
          onComplete: () => setHeroComplete(true)
        },
        0
      )
    }, hero)

    return () => context.revert()
  }, [heroRef, prefersReducedMotion, tileRefs])

  return isHeroComplete
}

export default useHeroEntranceAnimation
