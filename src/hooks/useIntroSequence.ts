import { useLayoutEffect, type RefObject } from "react"
import { gsap } from "gsap"

type IntroSequenceRefs = {
  heroRef: RefObject<HTMLElement | null>
  curtainRef: RefObject<HTMLDivElement | null>
  counterRef: RefObject<HTMLSpanElement | null>
  tileRefs: RefObject<HTMLDivElement[]>
}

function useIntroSequence({
  heroRef,
  curtainRef,
  counterRef,
  tileRefs
}: IntroSequenceRefs) {
  const prefersReducedMotion =
    typeof window !== "undefined" &&
    window.matchMedia("(prefers-reduced-motion: reduce)").matches

  useLayoutEffect(() => {
    const hero = heroRef.current
    const curtain = curtainRef.current
    const counter = counterRef.current
    const tiles = tileRefs.current

    if (
      prefersReducedMotion ||
      !hero ||
      !curtain ||
      !counter ||
      !tiles.length
    ) {
      return
    }

    const context = gsap.context(() => {
      gsap.set(tiles, {
        autoAlpha: 0,
        y: -36,
        rotationX: 8,
        scale: 0.98
      })

      const progress = { value: 0 }
      const timeline = gsap.timeline()

      timeline
        .to(progress, {
          value: 100,
          duration: 1.75,
          ease: "power1.inOut",
          onUpdate: () => {
            counter.textContent = String(Math.round(progress.value)).padStart(
              3,
              "0"
            )
          }
        })
        .to(curtain, {
          yPercent: -100,
          duration: 0.68,
          ease: "power3.inOut"
        })
        .to(
          tiles,
          {
            autoAlpha: 1,
            y: 0,
            rotationX: 0,
            scale: 1,
            duration: 0.42,
            stagger: 0.07,
            ease: "back.out(1.3)"
          },
          "-=0.08"
        )
    }, hero)

    return () => context.revert()
  }, [counterRef, curtainRef, heroRef, prefersReducedMotion, tileRefs])

  return prefersReducedMotion
}

export default useIntroSequence
