import { useLayoutEffect, useRef, type RefObject } from "react"
import { gsap } from "gsap"
import { ScrollTrigger } from "gsap/ScrollTrigger"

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
  const completed = useRef(false)
  const trigger = useRef<ScrollTrigger | null>(null)

  useLayoutEffect(() => {
    const section = sectionRef.current
    const path = pathRef.current
    const title = titleRef.current
    const paragraphs = paragraphRefs.current
    if (!section || !path || !title || paragraphs.length !== 3) return

    const pathLength = path.getTotalLength()
    gsap.registerPlugin(ScrollTrigger)
    const context = gsap.context(() => {
      if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) {
        gsap.set(path, { strokeDasharray: pathLength, strokeDashoffset: 0 })
        gsap.set([title, ...paragraphs], {
          opacity: 1,
          clipPath: "inset(0% 0% 0% 0%)"
        })
        completed.current = true
        return
      }

      gsap.set(path, {
        strokeDasharray: pathLength,
        strokeDashoffset: pathLength
      })
      gsap.set(title, { opacity: 0 })
      gsap.set(paragraphs, { opacity: 0, clipPath: "inset(100% 0% 0% 0%)" })

      const reveal = gsap.timeline({ paused: true })
      reveal
        .to(title, { opacity: 1, duration: 0.34, ease: "power1.out" })
        .to(
          paragraphs,
          {
            opacity: 1,
            clipPath: "inset(0% 0% 0% 0%)",
            duration: 0.42,
            stagger: 0.34,
            ease: "power1.out"
          },
          0.38
        )
        .to(
          path,
          { strokeDashoffset: 0, duration: 1.2, ease: "power1.inOut" },
          0.08
        )

      trigger.current = ScrollTrigger.create({
        trigger: section,
        start: "top top",
        end: "+=260%",
        pin: true,
        scrub: 0.55,
        invalidateOnRefresh: true,
        anticipatePin: 1,
        animation: reveal,
        onUpdate: (self) => {
          if (self.progress >= 0.995) completed.current = true
        }
      })
    }, section)

    return () => {
      trigger.current?.kill()
      trigger.current = null
      context.revert()
    }
  }, [paragraphRefs, pathRef, sectionRef, titleRef])
}

export default useAboutScrollAnimation
