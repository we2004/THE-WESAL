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

    expect(screen.getByRole("heading", { name: "I AM" })).toBeVisible()
    expect(
      screen.getByText(
        "A Software Engineering student at the University of Jeddah who loves building things and exploring what the web can become."
      )
    ).toBeVisible()
    expect(
      screen.getByText(
        "I'm currently drawn to creative frontend development, interactive design and animations. I'm also exploring full-stack development, AI-powered products and different ways to automate workflows."
      )
    ).toBeVisible()
    expect(
      screen.getByText(
        "I enjoy learning independently, experimenting with new ideas and figuring things out by building them. :)"
      )
    ).toBeVisible()

    const paths = container.querySelectorAll("path")
    expect(paths).toHaveLength(1)
    expect(paths[0]?.getAttribute("d")?.match(/[Mm]/g)).toHaveLength(1)
  })

  it("pins and reveals the line and biography in one scrubbed timeline", () => {
    mockMotionPreference(false)
    setPathLength()

    const timeline = gsap.timeline({ paused: true })
    const timelineTo = vi.spyOn(timeline, "to")
    const timelineFactory = vi.spyOn(gsap, "timeline").mockReturnValue(timeline)

    const { container } = render(<AboutSection />)
    const section = container.querySelector("section")
    const path = section?.querySelector("path")
    const heading = screen.getByRole("heading", { name: "I AM" })
    const paragraphs = [
      screen.getByText(
        "A Software Engineering student at the University of Jeddah who loves building things and exploring what the web can become."
      ),
      screen.getByText(
        "I'm currently drawn to creative frontend development, interactive design and animations. I'm also exploring full-stack development, AI-powered products and different ways to automate workflows."
      ),
      screen.getByText(
        "I enjoy learning independently, experimenting with new ideas and figuring things out by building them. :)"
      )
    ]
    const timelineOptions = timelineFactory.mock.calls[0]?.[0]

    expect(timelineOptions?.scrollTrigger).toMatchObject({
      trigger: section,
      start: "top top",
      pin: section,
      scrub: true
    })
    expect(timelineTo).toHaveBeenCalledTimes(5)
    expect(timelineTo.mock.calls[0]?.[0]).toBe(path)
    expect(timelineTo.mock.calls[1]?.[0]).toBe(heading)
    expect(timelineTo.mock.calls.slice(2).map(([target]) => target)).toEqual(
      paragraphs
    )
    for (const index of [2, 3, 4]) {
      expect(timelineTo.mock.calls[index]?.[1]).toMatchObject({
        opacity: 1,
        clipPath: "inset(0% 0% 0% 0%)"
      })
    }
    expect(timelineTo.mock.calls.map(([, , position]) => position)).toEqual([
      undefined,
      0.03,
      0.14,
      0.32,
      0.52
    ])

    timeline.kill()
  })
})
