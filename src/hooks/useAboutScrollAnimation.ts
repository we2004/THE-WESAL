import { useLayoutEffect, useRef, type RefObject } from "react"
import { gsap } from "gsap"
import { useSectionNavigation } from "./useSectionNavigation"

type AboutScrollRefs = {
  sectionRef: RefObject<HTMLElement | null>
  pathRef: RefObject<SVGPathElement | null>
  titleRef: RefObject<HTMLHeadingElement | null>
  paragraphRefs: RefObject<HTMLParagraphElement[]>
}

function useAboutScrollAnimation({
  sectionRef,
  pathRef,
  titleRef,
  paragraphRefs
}: AboutScrollRefs) {
  const navigation = useSectionNavigation()
  const phase = navigation?.phase
  const isInFlow = navigation?.isInFlow
  const finish = navigation?.finish
  const prefersReducedMotion =
    typeof window !== "undefined" &&
    window.matchMedia("(prefers-reduced-motion: reduce)").matches
  const completed = useRef(false)
  const drawing = useRef<gsap.core.Tween | null>(null)
  const reveal = useRef<gsap.core.Timeline | null>(null)

  useLayoutEffect(() => {
    const section = sectionRef.current
    const path = pathRef.current
    const title = titleRef.current
    const paragraphs = paragraphRefs.current
    if (
      !finish ||
      !section ||
      !path ||
      !title ||
      paragraphs.length !== 3 ||
      prefersReducedMotion
    )
      return

    const context = gsap.context(() => {
      const pathLength = path.getTotalLength()
      gsap.set(path, {
        strokeDasharray: pathLength,
        strokeDashoffset: pathLength
      })
      drawing.current = gsap.to(path, {
        paused: true,
        strokeDashoffset: 0,
        duration: 4.5,
        ease: "power1.inOut"
      })

      const blocks = [title, ...paragraphs]
      gsap.set(blocks, { opacity: 0 })
      const sequence = gsap.timeline({
        paused: true,
        onComplete: () => {
          completed.current = true
          finish()
        }
      })
      blocks.forEach((block, index) => {
        sequence.to(block, {
          opacity: 1,
          duration: index === 0 ? 0.34 : 0.42,
          ease: "power1.out"
        })
      })
      reveal.current = sequence
    }, section)

    return () => {
      context.revert()
      drawing.current = null
      reveal.current = null
      completed.current = false
    }
  }, [finish, paragraphRefs, pathRef, prefersReducedMotion, sectionRef, titleRef])

  useLayoutEffect(() => {
    if (isInFlow && reveal.current && !completed.current) {
      // Direct navigation skips the gesture sequence but leaves About readable.
      completed.current = true
      reveal.current.progress(1, true).pause()
    }
    if (phase === "entering" || phase === "active") {
      if (prefersReducedMotion) {
        if (phase === "active" && !completed.current) {
          completed.current = true
          finish?.()
        }
        return
      }
      drawing.current?.play()
      if (!completed.current) reveal.current?.play()
    }
  }, [finish, isInFlow, phase, prefersReducedMotion])
}

export default useAboutScrollAnimation
