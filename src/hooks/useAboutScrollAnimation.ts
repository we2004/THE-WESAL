import { useLayoutEffect, type RefObject } from "react"
import { gsap } from "gsap"
import { ScrollTrigger } from "gsap/ScrollTrigger"

gsap.registerPlugin(ScrollTrigger)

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
  useLayoutEffect(() => {
    const section = sectionRef.current
    const path = pathRef.current
    const title = titleRef.current
    const paragraphs = paragraphRefs.current

    if (!section || !path || !title || paragraphs.length !== 3) return

    const pathLength = path.getTotalLength()
    const prefersReducedMotion = window.matchMedia(
      "(prefers-reduced-motion: reduce)"
    ).matches

    const context = gsap.context(() => {
      if (prefersReducedMotion) {
        gsap.set(path, {
          strokeDasharray: pathLength,
          strokeDashoffset: 0
        })
        gsap.set([title, ...paragraphs], {
          opacity: 1,
          clipPath: "inset(0% 0% 0% 0%)"
        })
        return
      }

      gsap.set(path, {
        strokeDasharray: pathLength,
        strokeDashoffset: pathLength
      })
      gsap.set(title, { opacity: 0 })
      gsap.set(paragraphs, {
        opacity: 0,
        clipPath: "inset(100% 0% 0% 0%)"
      })

      const timeline = gsap.timeline({
        scrollTrigger: {
          trigger: section,
          start: "top top",
          end: () =>
            `+=${window.innerHeight * (window.innerWidth < 768 ? 1.65 : 2.1)}`,
          pin: section,
          scrub: true,
          invalidateOnRefresh: true,
          anticipatePin: 1
        }
      })

      timeline
        .to(path, {
          strokeDashoffset: 0,
          duration: 1,
          ease: "none"
        })
        .to(
          title,
          {
            opacity: 1,
            duration: 0.18,
            ease: "none"
          },
          0.03
        )
        .to(
          paragraphs[0],
          {
            opacity: 1,
            clipPath: "inset(0% 0% 0% 0%)",
            duration: 0.22,
            ease: "none"
          },
          0.14
        )
        .to(
          paragraphs[1],
          {
            opacity: 1,
            clipPath: "inset(0% 0% 0% 0%)",
            duration: 0.25,
            ease: "none"
          },
          0.32
        )
        .to(
          paragraphs[2],
          {
            opacity: 1,
            clipPath: "inset(0% 0% 0% 0%)",
            duration: 0.26,
            ease: "none"
          },
          0.52
        )
    }, section)

    return () => context.revert()
  }, [paragraphRefs, pathRef, sectionRef, titleRef])
}

export default useAboutScrollAnimation
