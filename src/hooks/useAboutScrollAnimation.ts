import { useLayoutEffect, useRef, type RefObject } from "react"
import { gsap } from "gsap"
import { useSectionPhase, useSectionStep } from "./useSectionNavigation"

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
  const phase = useSectionPhase()
  const flower = useRef<{ play: () => void; reset: () => void } | null>(null)
  const reveals = useRef<gsap.core.Tween[]>([])
  const revealed = useRef(0)

  useSectionStep(({ direction, axis }) => {
    if (axis !== "vertical") return false
    const previous = reveals.current[revealed.current - 1]
    if (previous && previous.progress() < 1) return true
    const next = reveals.current[revealed.current]
    if (direction < 0 || !next) return false

    revealed.current += 1
    next.play()
    return true
  })

  useLayoutEffect(() => {
    const section = sectionRef.current
    const path = pathRef.current
    const title = titleRef.current
    const paragraphs = paragraphRefs.current
    if (!section || !path || !title || paragraphs.length !== 3) return

    const pathLength = path.getTotalLength()
    let drawing: gsap.core.Tween | undefined
    const context = gsap.context(() => {
      if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) {
        gsap.set(path, { strokeDasharray: pathLength, strokeDashoffset: 0 })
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
      gsap.set(paragraphs, { opacity: 0, clipPath: "inset(100% 0% 0% 0%)" })

      reveals.current = [title, ...paragraphs].map((element, index) =>
        gsap.to(element, {
          opacity: 1,
          ...(index > 0 && { clipPath: "inset(0% 0% 0% 0%)" }),
          duration: index === 0 ? 0.34 : 0.42,
          ease: "power1.out",
          paused: true
        })
      )

      flower.current = {
        play: () => {
          if (drawing) return
          drawing = gsap.to(path, {
            strokeDashoffset: 0,
            duration: 4.5,
            ease: "power1.inOut"
          })
        },
        reset: () => {
          if (!drawing) return
          drawing.kill()
          drawing = undefined
          gsap.set(path, { strokeDashoffset: pathLength })
        }
      }
    }, section)

    return () => {
      drawing?.kill()
      flower.current = null
      reveals.current = []
      revealed.current = 0
      context.revert()
    }
  }, [paragraphRefs, pathRef, sectionRef, titleRef])

  useLayoutEffect(() => {
    if (phase === "active") flower.current?.play()
    if (phase === "before") flower.current?.reset()
  }, [phase])
}

export default useAboutScrollAnimation
