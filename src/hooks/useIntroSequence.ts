import { useLayoutEffect, useState, type RefObject } from "react"
import { gsap } from "gsap"

type IntroSequenceRefs = {
  heroRef: RefObject<HTMLElement | null>
  curtainRef: RefObject<HTMLDivElement | null>
  counterRef: RefObject<HTMLSpanElement | null>
  tileRefs: RefObject<HTMLDivElement[]>
}

const openingStorageEntry = "wesal-opening-complete"
let openingCompleted = false

function hasCompletedOpening() {
  try {
    return sessionStorage.getItem(openingStorageEntry) === "true"
  } catch {
    return openingCompleted
  }
}

function rememberOpening() {
  openingCompleted = true
  try {
    sessionStorage.setItem(openingStorageEntry, "true")
  } catch {
    // Continue using the in-memory result when storage is blocked.
  }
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
  const [skipOpening] = useState(hasCompletedOpening)
  const [isOpeningComplete, setOpeningComplete] = useState(
    prefersReducedMotion || skipOpening
  )
  const [isHeroComplete, setHeroComplete] = useState(prefersReducedMotion)

  useLayoutEffect(() => {
    const hero = heroRef.current
    const curtain = curtainRef.current
    const counter = counterRef.current
    const tiles = tileRefs.current

    if (prefersReducedMotion || !hero || !tiles.length) return

    const context = gsap.context(() => {
      gsap.set(tiles, { opacity: 0 })
      const timeline = gsap.timeline()

      if (!skipOpening && curtain && counter) {
        const progress = { value: 0 }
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
            ease: "power3.inOut",
            onComplete: () => {
              rememberOpening()
              setOpeningComplete(true)
            }
          })
      }

      timeline.to(
        tiles,
        {
          opacity: 1,
          duration: 0.42,
          stagger: 0.07,
          ease: "power1.out",
          onComplete: () => setHeroComplete(true)
        },
        skipOpening ? 0 : "-=0.08"
      )
    }, hero)

    return () => context.revert()
  }, [
    counterRef,
    curtainRef,
    heroRef,
    prefersReducedMotion,
    skipOpening,
    tileRefs
  ])

  return { isOpeningComplete, isHeroComplete }
}

export default useIntroSequence
