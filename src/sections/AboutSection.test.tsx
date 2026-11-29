import { render, screen } from "@testing-library/react"
import { gsap } from "gsap"
import { ScrollTrigger } from "gsap/ScrollTrigger"
import { afterEach, describe, expect, it, vi } from "vitest"
import { mockMotionPreference } from "../test/mockMotionPreference"
import AboutSection from "./AboutSection"

const originalGetTotalLength = Object.getOwnPropertyDescriptor(
  SVGElement.prototype,
  "getTotalLength"
)

function setPathLength() {
  Object.defineProperty(SVGElement.prototype, "getTotalLength", {
    configurable: true,
    value: () => 1200
  })
}

afterEach(() => {
  vi.restoreAllMocks()
  if (originalGetTotalLength) {
    Object.defineProperty(
      SVGElement.prototype,
      "getTotalLength",
      originalGetTotalLength
    )
  } else {
    Reflect.deleteProperty(SVGElement.prototype, "getTotalLength")
  }
})

describe("AboutSection", () => {
  it("shows the requested copy and one connected illustration", () => {
    mockMotionPreference(true)
    setPathLength()
    const { container } = render(<AboutSection />)

    expect(screen.getByRole("heading", { name: "WESAL" })).toBeVisible()
    expect(
      screen.getByText(
        "Is a Software Engineering student at the University of Jeddah who loves building things and exploring what the web can become."
      )
    ).toBeVisible()
    expect(
      screen.getByText(
        "Is currently drawn to creative frontend development, interactive design and animations. She is also exploring full-stack development, AI-powered products and different ways to automate workflows."
      )
    ).toBeVisible()
    expect(
      screen.getByText(
        "Enjoys learning independently, experimenting with new ideas and figuring things out by building them. :)"
      )
    ).toBeVisible()

    const paths = container.querySelectorAll("path")
    expect(paths).toHaveLength(1)
    expect(paths[0]?.getAttribute("d")?.match(/[Mm]/g)).toHaveLength(1)
  })

  it("draws the illustration automatically and reveals text at scroll thresholds", () => {
    mockMotionPreference(false)
    setPathLength()

    const scrollTriggerFactory = vi
      .spyOn(ScrollTrigger, "create")
      .mockReturnValue({} as ReturnType<typeof ScrollTrigger.create>)
    const textTweenFactory = vi.spyOn(gsap, "to")
    const flowerTween = gsap.delayedCall(1000, () => {})
    const killFlowerTween = vi.spyOn(flowerTween, "kill")
    const setFactory = vi
      .spyOn(gsap, "set")
      .mockImplementation(() => flowerTween)
    const flowerTweenFactory = vi
      .spyOn(gsap, "fromTo")
      .mockReturnValue(flowerTween as ReturnType<typeof gsap.fromTo>)

    const { container } = render(<AboutSection />)
    const section = container.querySelector("section")
    const path = section?.querySelector("path")
    const heading = screen.getByRole("heading", { name: "WESAL" })
    const paragraphs = [
      screen.getByText(
        "Is a Software Engineering student at the University of Jeddah who loves building things and exploring what the web can become."
      ),
      screen.getByText(
        "Is currently drawn to creative frontend development, interactive design and animations. She is also exploring full-stack development, AI-powered products and different ways to automate workflows."
      ),
      screen.getByText(
        "Enjoys learning independently, experimenting with new ideas and figuring things out by building them. :)"
      )
    ]
    const coverOptions = scrollTriggerFactory.mock.calls[0]?.[0]
    const pinOptions = scrollTriggerFactory.mock.calls[1]?.[0]

    expect(coverOptions).toMatchObject({
      trigger: section,
      start: "top bottom",
      end: "top top"
    })
    expect(pinOptions).toMatchObject({
      trigger: section,
      start: "top top",
      pin: section,
      invalidateOnRefresh: true
    })
    expect(flowerTweenFactory).not.toHaveBeenCalled()

    expect(textTweenFactory).toHaveBeenCalledTimes(4)
    expect(textTweenFactory.mock.calls.map(([target]) => target)).toEqual([
      heading,
      ...paragraphs
    ])
    for (const [, vars] of textTweenFactory.mock.calls) {
      expect(vars).toMatchObject({
        opacity: 1,
        paused: true,
        ease: "power1.out"
      })
      expect(vars).not.toHaveProperty("scrollTrigger")
    }

    expect(pinOptions).toHaveProperty("onUpdate")
    expect(pinOptions).toHaveProperty("onRefresh")

    const scrollTriggerOptions = pinOptions
    if (
      !scrollTriggerOptions ||
      typeof scrollTriggerOptions !== "object" ||
      !("onRefresh" in scrollTriggerOptions) ||
      typeof scrollTriggerOptions.onRefresh !== "function" ||
      !("onUpdate" in scrollTriggerOptions) ||
      typeof scrollTriggerOptions.onUpdate !== "function"
    ) {
      throw new Error("Expected ScrollTrigger refresh options")
    }

    const pinEnd = pinOptions?.end
    if (typeof pinEnd !== "function") {
      throw new Error("Expected a calculated About pin distance")
    }

    const revealDistance =
      window.innerHeight * (window.innerWidth < 768 ? 1.65 : 2.1)
    const readingDistance = window.innerHeight * 0.45
    const coverTransitionDistance = window.innerHeight
    const pinDistance =
      revealDistance * 0.9 + readingDistance + coverTransitionDistance
    expect(pinEnd({} as ScrollTrigger)).toBe(`+=${pinDistance}`)

    const finalParagraphTween = textTweenFactory.mock.results[3]?.value
    if (!finalParagraphTween) {
      throw new Error("Expected the final paragraph reveal animation")
    }
    const playFinalParagraph = vi
      .spyOn(finalParagraphTween, "play")
      .mockImplementation(() => finalParagraphTween)
    scrollTriggerOptions.onUpdate({
      progress: (0.82 * revealDistance) / pinDistance
    } as Parameters<typeof scrollTriggerOptions.onUpdate>[0])
    expect(playFinalParagraph).not.toHaveBeenCalled()
    scrollTriggerOptions.onUpdate({
      progress: (0.91 * revealDistance) / pinDistance
    } as Parameters<typeof scrollTriggerOptions.onUpdate>[0])
    expect(playFinalParagraph).toHaveBeenCalledOnce()

    const coverTriggerOptions = coverOptions
    if (
      !coverTriggerOptions ||
      typeof coverTriggerOptions !== "object" ||
      !("onLeave" in coverTriggerOptions) ||
      typeof coverTriggerOptions.onLeave !== "function" ||
      !("onUpdate" in coverTriggerOptions) ||
      typeof coverTriggerOptions.onUpdate !== "function"
    ) {
      throw new Error("Expected flower transition callbacks")
    }

    coverTriggerOptions.onLeave({} as ScrollTrigger)
    const flowerCall = flowerTweenFactory.mock.calls[0]
    expect(flowerCall?.[0]).toBe(path)
    expect(flowerCall?.[1]).toEqual({ strokeDashoffset: 1200 })
    expect(flowerCall?.[2]).toEqual({
      strokeDashoffset: 0,
      duration: 4.5,
      ease: "power1.inOut"
    })
    coverTriggerOptions.onUpdate({
      progress: 0,
      direction: -1
    } as ScrollTrigger)
    expect(killFlowerTween).toHaveBeenCalledOnce()
    const resetCall = setFactory.mock.calls.slice(-1)[0]
    expect(resetCall?.[0]).toBe(path)
    expect(resetCall?.[1]).toEqual({ strokeDashoffset: 1200 })

    const spacer = section?.parentElement
    const originalClientWidth = Object.getOwnPropertyDescriptor(
      document.documentElement,
      "clientWidth"
    )
    if (!spacer) throw new Error("Expected the section container")

    spacer.classList.add("pin-spacer")
    const bodyRect = vi
      .spyOn(document.body, "getBoundingClientRect")
      .mockReturnValue({
        width: 640.5
      } as DOMRect)
    Object.defineProperty(document.documentElement, "clientWidth", {
      configurable: true,
      value: 641
    })

    try {
      scrollTriggerOptions.onRefresh({
        progress: 0
      } as Parameters<typeof scrollTriggerOptions.onRefresh>[0])

      expect(spacer.style.width).toBe("640.5px")
      expect(section?.style.maxInlineSize).toBe("640.5px")
    } finally {
      bodyRect.mockRestore()
      if (originalClientWidth) {
        Object.defineProperty(
          document.documentElement,
          "clientWidth",
          originalClientWidth
        )
      } else {
        Reflect.deleteProperty(document.documentElement, "clientWidth")
      }
    }
  })
})
