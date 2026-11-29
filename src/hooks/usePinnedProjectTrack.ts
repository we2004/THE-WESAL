import {
  useCallback,
  useLayoutEffect,
  useRef,
  useState,
  type RefObject
} from "react"
import { gsap } from "gsap"
import { ScrollTrigger } from "gsap/ScrollTrigger"
import type { ScrollTrigger as ScrollTriggerInstance } from "gsap/ScrollTrigger"
import { projects } from "../data/projects"
import usePinnedProjectTrackInput from "./usePinnedProjectTrackInput"
import { syncPinnedSectionWidth } from "../utils/syncPinnedSectionWidth"

gsap.registerPlugin(ScrollTrigger)

type UsePinnedProjectTrackOptions = {
  onNavigate: () => void
  sectionRef: RefObject<HTMLElement | null>
  viewportRef: RefObject<HTMLDivElement | null>
  trackRef: RefObject<HTMLDivElement | null>
}

type ProjectTrackMetrics = {
  step: number
  travel: number
  xForIndex: (index: number) => number
}

function usePinnedProjectTrack({
  onNavigate,
  sectionRef,
  viewportRef,
  trackRef
}: UsePinnedProjectTrackOptions) {
  const scrollTriggerRef = useRef<ScrollTriggerInstance | null>(null)
  const metricsRef = useRef<ProjectTrackMetrics | null>(null)
  const activeIndexRef = useRef(0)
  const transitionTweenRef = useRef<gsap.core.Tween | null>(null)
  const isTransitioningRef = useRef(false)
  const [activeIndex, setActiveIndex] = useState(0)
  const [isTransitioning, setIsTransitioning] = useState(false)

  const navigateToProject = useCallback(
    (index: number) => {
      const scrollTrigger = scrollTriggerRef.current
      const metrics = metricsRef.current
      const track = trackRef.current
      if (!scrollTrigger || !metrics || !track || isTransitioningRef.current) {
        return
      }

      const nextIndex = Math.max(0, Math.min(projects.length - 1, index))
      if (nextIndex === activeIndexRef.current) return

      onNavigate()
      isTransitioningRef.current = true
      setIsTransitioning(true)

      const lastIndex = projects.length - 1
      const targetScroll =
        nextIndex === lastIndex
          ? Math.max(scrollTrigger.start, scrollTrigger.end - 1)
          : scrollTrigger.start + metrics.step * nextIndex
      scrollTrigger.scroll(targetScroll)

      const finishTransition = () => {
        activeIndexRef.current = nextIndex
        setActiveIndex(nextIndex)
        isTransitioningRef.current = false
        setIsTransitioning(false)
        transitionTweenRef.current = null
      }

      if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) {
        gsap.set(track, { x: metrics.xForIndex(nextIndex) })
        finishTransition()
        return
      }

      transitionTweenRef.current = gsap.to(track, {
        x: metrics.xForIndex(nextIndex),
        duration: 0.9,
        ease: "power3.inOut",
        overwrite: "auto",
        onComplete: finishTransition
      })
    },
    [onNavigate, trackRef]
  )

  usePinnedProjectTrackInput({
    activeIndexRef,
    isTransitioningRef,
    navigateToProject,
    scrollTriggerRef,
    viewportRef
  })

  useLayoutEffect(() => {
    const section = sectionRef.current
    const viewport = viewportRef.current
    const track = trackRef.current
    if (!section || !viewport || !track) return

    const originalMaxInlineSize = viewport.style.maxInlineSize
    const getMetrics = (): ProjectTrackMetrics => {
      const firstCard = track.querySelector<HTMLElement>("[data-project-card]")
      const gap =
        Number.parseFloat(window.getComputedStyle(track).columnGap) || 0
      const cardWidth = firstCard?.getBoundingClientRect().width ?? 0
      const step = cardWidth + gap
      const startOffset = Math.max(0, (viewport.clientWidth - cardWidth) / 2)
      const direction =
        window.getComputedStyle(track).direction === "rtl" ? -1 : 1

      return {
        step,
        travel: step * (projects.length - 1),
        xForIndex: (index) => direction * (startOffset - step * index)
      }
    }

    const syncMetrics = () => {
      syncPinnedSectionWidth(viewport)
      const metrics = getMetrics()
      metricsRef.current = metrics
      if (!isTransitioningRef.current) {
        gsap.set(track, {
          x: metrics.xForIndex(activeIndexRef.current)
        })
      }
      return metrics
    }

    const context = gsap.context(() => {
      gsap.set(track, { x: getMetrics().xForIndex(0) })

      const trigger = ScrollTrigger.create({
        trigger: section,
        start: "top top",
        end: () => {
          metricsRef.current = getMetrics()
          return `+=${metricsRef.current.travel}`
        },
        pin: viewport,
        pinSpacing: true,
        anticipatePin: 1,
        invalidateOnRefresh: true,
        onRefresh: (self) => {
          const metrics = syncMetrics()
          if (!isTransitioningRef.current) {
            const index = Math.max(
              0,
              Math.min(
                projects.length - 1,
                Math.round(self.progress * (projects.length - 1))
              )
            )
            activeIndexRef.current = index
            setActiveIndex(index)
            gsap.set(track, { x: metrics.xForIndex(index) })
          }
        }
      })
      scrollTriggerRef.current = trigger
      syncMetrics()
      ScrollTrigger.refresh()
    }, section)

    let resizeFrame: number | undefined
    const handleResize = () => {
      if (resizeFrame !== undefined) {
        window.cancelAnimationFrame(resizeFrame)
      }
      resizeFrame = window.requestAnimationFrame(() => {
        resizeFrame = undefined
        transitionTweenRef.current?.kill()
        transitionTweenRef.current = null
        isTransitioningRef.current = false
        setIsTransitioning(false)
        syncPinnedSectionWidth(viewport)
        ScrollTrigger.refresh()
      })
    }

    window.addEventListener("resize", handleResize)

    return () => {
      window.removeEventListener("resize", handleResize)
      if (resizeFrame !== undefined) {
        window.cancelAnimationFrame(resizeFrame)
      }
      transitionTweenRef.current?.kill()
      scrollTriggerRef.current = null
      metricsRef.current = null
      viewport.style.maxInlineSize = originalMaxInlineSize
      context.revert()
    }
  }, [sectionRef, trackRef, viewportRef])

  return { activeIndex, isTransitioning, navigateToProject }
}

export default usePinnedProjectTrack
