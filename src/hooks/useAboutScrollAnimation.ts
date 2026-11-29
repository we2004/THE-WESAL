import { useLayoutEffect, type RefObject } from "react"
import { gsap } from "gsap"
import { ScrollTrigger } from "gsap/ScrollTrigger"
import { syncPinnedSectionWidth } from "../utils/syncPinnedSectionWidth"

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
    const originalMaxInlineSize = section.style.maxInlineSize
    const prefersReducedMotion = window.matchMedia(
      "(prefers-reduced-motion: reduce)"
    ).matches
    let flowerTween: gsap.core.Tween | undefined

    const syncPinWidths = () => syncPinnedSectionWidth(section)
    const getRevealDistance = () =>
      window.innerHeight * (window.innerWidth < 768 ? 1.65 : 2.1)
    const getReadingDistance = () => window.innerHeight * 0.45
    const getCoverTransitionDistance = () => window.innerHeight
    const getPinDistance = () =>
      getRevealDistance() * 0.9 +
      getReadingDistance() +
      getCoverTransitionDistance()
    const getRevealProgress = (progress: number) =>
      Math.min(1, (progress * getPinDistance()) / getRevealDistance())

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

      const revealGroups = [
        {
          threshold: 0.08,
          isVisible: false,
          animation: gsap.to(title, {
            opacity: 1,
            duration: 0.34,
            ease: "power1.out",
            paused: true
          })
        },
        {
          threshold: 0.28,
          isVisible: false,
          animation: gsap.to(paragraphs[0], {
            opacity: 1,
            clipPath: "inset(0% 0% 0% 0%)",
            duration: 0.42,
            ease: "power1.out",
            paused: true
          })
        },
        {
          threshold: 0.5,
          isVisible: false,
          animation: gsap.to(paragraphs[1], {
            opacity: 1,
            clipPath: "inset(0% 0% 0% 0%)",
            duration: 0.42,
            ease: "power1.out",
            paused: true
          })
        },
        {
          threshold: 0.9,
          isVisible: false,
          animation: gsap.to(paragraphs[2], {
            opacity: 1,
            clipPath: "inset(0% 0% 0% 0%)",
            duration: 0.42,
            ease: "power1.out",
            paused: true
          })
        }
      ]

      const updateTextReveals = (progress: number) => {
        for (const group of revealGroups) {
          const shouldBeVisible = progress >= group.threshold

          if (group.isVisible === shouldBeVisible) continue

          group.isVisible = shouldBeVisible
          if (shouldBeVisible) {
            group.animation.play()
          } else {
            group.animation.reverse()
          }
        }
      }

      const resetFlower = () => {
        flowerTween?.kill()
        flowerTween = undefined
        gsap.set(path, { strokeDashoffset: pathLength })
      }

      ScrollTrigger.create({
        trigger: section,
        start: "top bottom",
        end: "top top",
        onLeave: () => {
          flowerTween?.kill()
          flowerTween = gsap.fromTo(
            path,
            { strokeDashoffset: pathLength },
            {
              strokeDashoffset: 0,
              duration: 4.5,
              ease: "power1.inOut"
            }
          )
        },
        onUpdate: (self) => {
          if (self.progress === 0 && self.direction < 0) resetFlower()
        }
      })

      ScrollTrigger.create({
        trigger: section,
        start: "top top",
        end: () => `+=${getPinDistance()}`,
        pin: section,
        invalidateOnRefresh: true,
        anticipatePin: 1,
        onUpdate: (self) => updateTextReveals(getRevealProgress(self.progress)),
        onRefresh: (self) => {
          updateTextReveals(getRevealProgress(self.progress))
          syncPinWidths()
        }
      })
      updateTextReveals(0)
    }, section)

    let resizeFrame: number | undefined
    const handleResize = () => {
      if (resizeFrame !== undefined) {
        window.cancelAnimationFrame(resizeFrame)
      }

      resizeFrame = window.requestAnimationFrame(() => {
        resizeFrame = undefined
        syncPinWidths()
        ScrollTrigger.refresh()
      })
    }

    if (!prefersReducedMotion) {
      window.addEventListener("resize", handleResize)
    }

    return () => {
      window.removeEventListener("resize", handleResize)
      if (resizeFrame !== undefined) {
        window.cancelAnimationFrame(resizeFrame)
      }
      flowerTween?.kill()
      context.revert()
      section.style.maxInlineSize = originalMaxInlineSize
    }
  }, [paragraphRefs, pathRef, sectionRef, titleRef])
}

export default useAboutScrollAnimation
