import { render, screen } from "@testing-library/react"
import { gsap } from "gsap"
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

  it("scrubs the illustration and reveals text at independent thresholds", () => {
    mockMotionPreference(false)
    setPathLength()

    const timeline = gsap.timeline({ paused: true })
    const timelineTo = vi.spyOn(timeline, "to")
    const timelineFactory = vi.spyOn(gsap, "timeline").mockReturnValue(timeline)
    const textTweenFactory = vi.spyOn(gsap, "to")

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
    const timelineOptions = timelineFactory.mock.calls[0]?.[0]

    expect(timelineOptions?.scrollTrigger).toMatchObject({
      trigger: section,
      start: "top top",
      pin: section,
      scrub: true
    })
    expect(timelineTo).toHaveBeenCalledTimes(1)
    expect(timelineTo.mock.calls[0]?.[0]).toBe(path)
    expect(timelineTo.mock.calls[0]?.[1]).toMatchObject({
      strokeDashoffset: 0,
      duration: 1,
      ease: "none"
    })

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

    expect(timelineOptions?.scrollTrigger).toHaveProperty("onUpdate")
    expect(timelineOptions?.scrollTrigger).toHaveProperty("onRefresh")

    const scrollTriggerOptions = timelineOptions?.scrollTrigger
    if (
      !scrollTriggerOptions ||
      typeof scrollTriggerOptions !== "object" ||
      !("onRefresh" in scrollTriggerOptions) ||
      typeof scrollTriggerOptions.onRefresh !== "function"
    ) {
      throw new Error("Expected ScrollTrigger refresh options")
    }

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

    timeline.kill()
  })
})
