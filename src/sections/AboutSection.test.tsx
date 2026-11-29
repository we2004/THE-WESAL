import { render, screen } from "@testing-library/react"
import { afterEach, describe, expect, it, vi } from "vitest"
import { mockMotionPreference } from "../test/mockMotionPreference"
import AboutSection from "./AboutSection"

const originalGetTotalLength = Object.getOwnPropertyDescriptor(
  SVGElement.prototype,
  "getTotalLength"
)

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
  it("shows its copy and illustration immediately with reduced motion", () => {
    mockMotionPreference(true)
    Object.defineProperty(SVGElement.prototype, "getTotalLength", {
      configurable: true,
      value: () => 1200
    })

    const { container } = render(<AboutSection />)

    expect(screen.getByRole("heading", { name: "WESAL" })).toBeVisible()
    expect(
      screen.getByText(
        "Is a Software Engineering student at the University of Jeddah who loves building things and exploring what the web can become."
      )
    ).toBeVisible()
    expect(container.querySelectorAll("p")).toHaveLength(4)
  })
})
