import { useLayoutEffect, type RefObject } from "react"
import { gsap } from "gsap"
import { ScrollTrigger } from "gsap/ScrollTrigger"
import {
  addSvgDrawingAnimation,
  prepareSvgPathsForDrawing
} from "../utils/svgDrawing"

function useContactEntranceAnimation(
  sectionRef: RefObject<HTMLElement | null>
) {
  useLayoutEffect(() => {
    const section = sectionRef.current
    if (
      !section ||
      window.matchMedia("(prefers-reduced-motion: reduce)").matches
    )
      return

    const [marker, ...intro] = section.querySelectorAll("[data-contact-intro]")
    if (!marker) return
    const title = section.querySelectorAll("[data-contact-title]")
    const details = section.querySelectorAll("[data-contact-detail]")
    const flower = section.querySelectorAll<SVGPathElement>(
      "[data-contact-flower]"
    )
    const butterflies = section.querySelectorAll<SVGPathElement>(
      "[data-contact-butterfly]"
    )

    gsap.registerPlugin(ScrollTrigger)
    const context = gsap.context(() => {
      gsap.set([marker, ...intro, ...title, ...details], { opacity: 0 })
      gsap.set(title, { y: 18 })

      const artworkPaths = [...flower, ...butterflies]
      prepareSvgPathsForDrawing(artworkPaths)

      const entrance = gsap.timeline({ paused: true })
      entrance
        .addLabel("drawArtwork", 0.36)
        .to(marker, { opacity: 1, duration: 0.5, ease: "power2.out" }, 0)
        .to(
          intro,
          { opacity: 1, duration: 0.9, stagger: 0.22, ease: "power2.out" },
          0.22
        )
        .to(
          title,
          {
            opacity: 1,
            y: 0,
            duration: 1.05,
            stagger: 0.22,
            ease: "power2.out",
            clearProps: "transform"
          },
          0.55
        )
        .to(
          details,
          { opacity: 1, duration: 0.9, stagger: 0.2, ease: "power2.out" },
          1.2
        )

      addSvgDrawingAnimation(
        entrance,
        Array.from(flower),
        "drawArtwork",
        4.5,
        0.14
      )
      addSvgDrawingAnimation(
        entrance,
        Array.from(butterflies),
        "drawArtwork",
        2,
        0.33
      )

      ScrollTrigger.create({
        trigger: intro[0] ?? marker,
        start: "clamp(top 65%)",
        once: true,
        onEnter: () => entrance.play()
      })
    }, section)

    return () => context.revert()
  }, [sectionRef])
}

export default useContactEntranceAnimation
