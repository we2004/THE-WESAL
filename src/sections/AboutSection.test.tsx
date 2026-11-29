import { act, render, screen } from "@testing-library/react"
import { gsap } from "gsap"
import {
  SectionNavigationContext,
  type SectionStep
} from "../hooks/useSectionNavigation"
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

  it("starts drawing on activation and gives each biography reveal its own gesture", () => {
    mockMotionPreference(false)
    setPathLength()
    const motion = vi.spyOn(gsap, "to")
    const register = vi.fn<
      (index: number, handler: (step: SectionStep) => boolean) => () => void
    >(() => () => {})
    const chapter = (phase: "before" | "active" | "covered") => (
      <SectionNavigationContext.Provider value={{ phase, index: 1, register }}>
        <AboutSection />
      </SectionNavigationContext.Provider>
    )
    const { container, rerender } = render(chapter("before"))
    const path = container.querySelector("path")
    const text = motion.mock.results.map(
      ({ value }) => value as gsap.core.Tween
    )
    expect(text).toHaveLength(4)
    expect(Number.parseFloat(path?.style.strokeDashoffset ?? "")).toBe(1200)

    rerender(chapter("active"))
    expect(motion.mock.lastCall?.[0]).toBe(path)
    expect(motion.mock.lastCall?.[1]).toMatchObject({
      strokeDashoffset: 0,
      duration: 4.5,
      ease: "power1.inOut"
    })

    const step = register.mock.lastCall?.[1]
    const forward = { direction: 1, axis: "vertical" } as const
    act(() => {
      for (const reveal of text) {
        expect(step?.(forward)).toBe(true)
        expect(reveal.paused()).toBe(false)
        expect(step?.(forward)).toBe(true)
        reveal.progress(1)
      }
    })
    expect(step?.(forward)).toBe(false)

    rerender(chapter("covered"))
    rerender(chapter("active"))
    expect(motion).toHaveBeenCalledTimes(5)
    expect(step?.(forward)).toBe(false)

    rerender(chapter("before"))
    expect(Number.parseFloat(path?.style.strokeDashoffset ?? "")).toBe(1200)
  })
})
