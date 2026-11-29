import {
  useLayoutEffect,
  useRef,
  type MutableRefObject,
  type RefObject
} from "react"
import { gsap } from "gsap"
import { useSectionPhase, useSectionStep } from "./useSectionNavigation"

type ArtisticInterludeRefs = {
  sectionRef: RefObject<HTMLElement | null>
  wordRefs: RefObject<HTMLSpanElement[]>
  flowerRefs: RefObject<SVGPathElement[]>
}

type FlowerBreeze = {
  flower: SVGPathElement
  originalPath: string
  maxHeight: number
  amplitude: number
  speed: number
  phase: number
}

function getHeightDependentPath(
  originalPath: string,
  flower: FlowerBreeze,
  time: number
) {
  const segments = Array.from(originalPath.matchAll(/([MC])([^MC]*)/g))
  return segments
    .map((segment) => {
      const command = segment[1]
      const values = Array.from(
        segment[2]?.matchAll(/[-+]?(?:\d*\.)?\d+/g) ?? []
      ).map((match) => Number(match[0]))
      if (!command || values.length === 0) return ""

      const transformed: number[] = []
      for (let index = 0; index < values.length; index += 2) {
        const x = values[index]
        const y = values[index + 1]
        if (x === undefined || y === undefined) continue

        const heightRatio =
          y < 0 ? Math.min(1, Math.abs(y) / flower.maxHeight) : 0
        const phase = time * flower.speed + flower.phase - heightRatio * 0.72
        const wind = Math.sin(phase) * 0.7 + Math.sin(phase * 0.63 + 1.2) * 0.3
        const displacement =
          wind * flower.amplitude * Math.pow(heightRatio, 1.28)

        transformed.push(x + displacement, y)
      }

      const formatted = transformed.map((value) => value.toFixed(2)).join(" ")
      return `${command}${formatted}`
    })
    .join(" ")
}

function getMaxFlowerHeight(path: string) {
  const values = Array.from(path.matchAll(/[-+]?(?:\d*\.)?\d+/g)).map((match) =>
    Number(match[0])
  )
  let lowest = 0
  for (let index = 1; index < values.length; index += 2) {
    lowest = Math.min(lowest, values[index] ?? 0)
  }
  return Math.abs(lowest)
}

function stopBreeze(
  breeze: MutableRefObject<{
    flowers: FlowerBreeze[]
    ticker: () => void
  } | null>
) {
  if (!breeze.current) return
  gsap.ticker.remove(breeze.current.ticker)
  breeze.current.flowers.forEach((flower) => {
    gsap.set(flower.flower, { attr: { d: flower.originalPath } })
  })
  breeze.current = null
}

function startBreeze(
  flowerRefs: RefObject<SVGPathElement[]>,
  drawings: MutableRefObject<gsap.core.Tween[]>,
  breeze: MutableRefObject<{
    flowers: FlowerBreeze[]
    ticker: () => void
  } | null>
) {
  if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) return
  if (breeze.current) return

  drawings.current.forEach((drawing) => {
    drawing.progress(1)
    drawing.kill()
  })
  drawings.current = []

  const flowers = flowerRefs.current
    .filter((flower): flower is SVGPathElement => Boolean(flower))
    .map((flower, index) => {
      const originalPath = flower.getAttribute("d") ?? ""
      return {
        flower,
        originalPath,
        maxHeight: getMaxFlowerHeight(originalPath),
        amplitude: 2.4 + (index % 4) * 0.55,
        speed: 0.62 + (index % 5) * 0.055,
        phase: index * 0.68
      }
    })

  const startedAt = performance.now() / 1000
  const ticker = () => {
    const time = performance.now() / 1000 - startedAt
    flowers.forEach((flower) => {
      gsap.set(flower.flower, {
        attr: {
          d: getHeightDependentPath(flower.originalPath, flower, time)
        }
      })
    })
  }

  breeze.current = { flowers, ticker }
  gsap.ticker.add(ticker)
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
  const breeze = useRef<{
    flowers: FlowerBreeze[]
    ticker: () => void
  } | null>(null)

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
      startBreeze(flowerRefs, drawings, breeze)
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
      stopBreeze(breeze)
      context.revert()
    }
  }, [flowerRefs, sectionRef, wordRefs])

  useLayoutEffect(() => {
    const flowers = flowerRefs.current
    if (!flowers.length) return

    if (phase === "before") {
      entered.current = false
      stopBreeze(breeze)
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
      stopBreeze(breeze)
      return
    }

    const words = wordRefs.current
    if (entered.current) {
      if (stage.current > 0) gsap.set(words, { opacity: 1 })
      if (stage.current > 1) {
        startBreeze(flowerRefs, drawings, breeze)
      }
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
    if (stage.current > 1) {
      startBreeze(flowerRefs, drawings, breeze)
    }
  }, [phase, flowerRefs, wordRefs])
}

export default useArtisticInterludeAnimation
