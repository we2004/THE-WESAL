import { useLayoutEffect, useRef, useState, type RefObject } from "react"
import { gsap } from "gsap"
import { projects } from "../data/projects"
import { useSectionPhase, type SectionStep } from "./useSectionNavigation"

type UseProjectTrackOptions = {
  onNavigate: () => void
  viewportRef: RefObject<HTMLDivElement | null>
  trackRef: RefObject<HTMLDivElement | null>
}

const lastIndex = projects.length - 1

function useProjectTrack({
  onNavigate,
  viewportRef,
  trackRef
}: UseProjectTrackOptions) {
  const phase = useSectionPhase()
  const indexRef = useRef(0)
  const tweenRef = useRef<gsap.core.Tween | null>(null)
  const [activeIndex, setActiveIndex] = useState(0)
  const [isTransitioning, setIsTransitioning] = useState(false)

  function navigateToProject(index: number) {
    const track = trackRef.current
    const viewport = viewportRef.current
    if (!track || !viewport || tweenRef.current || phase !== "active") return

    const next = gsap.utils.clamp(0, lastIndex, index)
    if (next === indexRef.current) return
    const x = getProjectOffset(viewport, track, next)

    onNavigate()
    indexRef.current = next
    const finish = () => {
      tweenRef.current = null
      setActiveIndex(next)
      setIsTransitioning(false)
    }

    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) {
      gsap.set(track, { x })
      finish()
      return
    }

    setIsTransitioning(true)
    tweenRef.current = gsap.to(track, {
      x,
      duration: 0.9,
      ease: "power3.inOut",
      overwrite: "auto",
      onComplete: finish
    })
  }

  function stepProject({ axis, direction }: SectionStep) {
    if (tweenRef.current) return true
    if (axis === "edge") {
      navigateToProject(direction < 0 ? 0 : lastIndex)
      return true
    }

    const track = trackRef.current
    const isRtl = track && getComputedStyle(track).direction === "rtl"
    const next =
      indexRef.current +
      (axis === "horizontal" && isRtl ? -direction : direction)
    if (next < 0 || next > lastIndex) return false

    navigateToProject(next)
    return true
  }

  useLayoutEffect(() => {
    const viewport = viewportRef.current
    const track = trackRef.current
    if (!viewport || !track || phase === "before") return

    const syncTrack = () => {
      tweenRef.current?.kill()
      tweenRef.current = null
      gsap.set(track, {
        x: getProjectOffset(viewport, track, indexRef.current)
      })
      setActiveIndex(indexRef.current)
      setIsTransitioning(false)
    }

    syncTrack()
    window.addEventListener("resize", syncTrack)
    return () => {
      window.removeEventListener("resize", syncTrack)
      tweenRef.current?.kill()
    }
  }, [phase, trackRef, viewportRef])

  return { activeIndex, isTransitioning, navigateToProject, stepProject }
}

function getProjectOffset(
  viewport: HTMLDivElement,
  track: HTMLDivElement,
  index: number
) {
  const card = track.querySelector<HTMLElement>("[data-project-card]")
  const { columnGap, direction } = getComputedStyle(track)
  const gap = Number.parseFloat(columnGap) || 0
  const width = card?.getBoundingClientRect().width ?? 0
  const start = Math.max(0, (viewport.clientWidth - width) / 2)
  return (direction === "rtl" ? -1 : 1) * (start - (width + gap) * index)
}

export default useProjectTrack
