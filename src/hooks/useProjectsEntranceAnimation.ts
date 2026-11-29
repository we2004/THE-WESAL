import { useLayoutEffect, type RefObject } from "react"
import { gsap } from "gsap"
import { ScrollTrigger } from "gsap/ScrollTrigger"

gsap.registerPlugin(ScrollTrigger)

type UseProjectsEntranceAnimationOptions = {
  bottomButterflyRef: RefObject<SVGPathElement | null>
  builtRef: RefObject<HTMLSpanElement | null>
  markerRef: RefObject<HTMLParagraphElement | null>
  progressRef: RefObject<HTMLElement | null>
  sectionRef: RefObject<HTMLElement | null>
  topButterflyRef: RefObject<SVGPathElement | null>
  trackRef: RefObject<HTMLDivElement | null>
  wesalRef: RefObject<HTMLSpanElement | null>
}

function useProjectsEntranceAnimation({
  bottomButterflyRef,
  builtRef,
  markerRef,
  progressRef,
  sectionRef,
  topButterflyRef,
  trackRef,
  wesalRef
}: UseProjectsEntranceAnimationOptions) {
  useLayoutEffect(() => {
    const section = sectionRef.current
    const marker = markerRef.current
    const wesal = wesalRef.current
    const built = builtRef.current
    const track = trackRef.current
    const progress = progressRef.current
    const topButterfly = topButterflyRef.current
    const bottomButterfly = bottomButterflyRef.current

    if (
      !section ||
      !marker ||
      !wesal ||
      !built ||
      !track ||
      !progress ||
      !topButterfly ||
      !bottomButterfly
    ) {
      return
    }

    const paths = [topButterfly, bottomButterfly]
    const pathLengths = paths.map((path) => path.getTotalLength())
    const prefersReducedMotion = window.matchMedia(
      "(prefers-reduced-motion: reduce)"
    ).matches
    let entranceTimeline: gsap.core.Timeline | null = null

    const setInitialState = () => {
      gsap.set([marker, wesal, built], { autoAlpha: 0 })
      gsap.set(track, { autoAlpha: 0, y: 18 })
      gsap.set(progress, { autoAlpha: 0, y: 8 })
      paths.forEach((path, index) => {
        const pathLength = pathLengths[index]
        if (pathLength === undefined) return
        gsap.set(path, {
          strokeDasharray: pathLength,
          strokeDashoffset: pathLength
        })
      })
    }

    const setVisibleState = () => {
      gsap.set([marker, wesal, built, track, progress], {
        autoAlpha: 1,
        y: 0
      })
      paths.forEach((path, index) => {
        const pathLength = pathLengths[index]
        if (pathLength === undefined) return
        gsap.set(path, {
          strokeDasharray: pathLength,
          strokeDashoffset: 0
        })
      })
    }

    const context = gsap.context(() => {
      if (prefersReducedMotion) {
        setVisibleState()
        return
      }

      setInitialState()

      const playEntrance = () => {
        if (entranceTimeline) return

        entranceTimeline = gsap.timeline()
        entranceTimeline
          .to(marker, { autoAlpha: 1, duration: 0.4, ease: "power1.out" }, 0)
          .to(wesal, { autoAlpha: 1, duration: 0.48, ease: "power2.out" }, 0.08)
          .to(built, { autoAlpha: 1, duration: 0.48, ease: "power2.out" }, 0.2)
          .fromTo(
            track,
            { autoAlpha: 0, y: 18 },
            {
              autoAlpha: 1,
              y: 0,
              duration: 0.68,
              ease: "power2.out"
            },
            0.22
          )
          .fromTo(
            progress,
            { autoAlpha: 0, y: 8 },
            {
              autoAlpha: 1,
              y: 0,
              duration: 0.42,
              ease: "power2.out"
            },
            0.5
          )

        paths.forEach((path, index) => {
          const pathLength = pathLengths[index]
          if (pathLength === undefined) return
          entranceTimeline?.fromTo(
            path,
            { strokeDashoffset: pathLength },
            {
              strokeDashoffset: 0,
              duration: 4.5,
              ease: "power1.inOut"
            },
            0.12
          )
        })
      }

      const resetEntrance = () => {
        if (
          !entranceTimeline ||
          ("isRefreshing" in ScrollTrigger && ScrollTrigger.isRefreshing) ||
          section.getBoundingClientRect().top < window.innerHeight
        ) {
          return
        }

        entranceTimeline.kill()
        entranceTimeline = null
        setInitialState()
      }

      ScrollTrigger.create({
        trigger: section,
        // The stack uncovers About as Projects moves down through the viewport.
        start: "top bottom",
        end: "top top",
        onLeave: playEntrance,
        onLeaveBack: resetEntrance,
        onRefresh: (self) => {
          if (self.scroll() >= self.end) playEntrance()
        }
      })
    }, section)

    return () => {
      entranceTimeline?.kill()
      context.revert()
    }
  }, [
    bottomButterflyRef,
    builtRef,
    markerRef,
    progressRef,
    sectionRef,
    topButterflyRef,
    trackRef,
    wesalRef
  ])
}

export default useProjectsEntranceAnimation
