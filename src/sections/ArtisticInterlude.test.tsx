import { render } from "@testing-library/react"
import { afterEach, describe, expect, it, vi } from "vitest"
import { mockMotionPreference } from "../test/mockMotionPreference"
import ArtisticInterlude from "./ArtisticInterlude"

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

describe("ArtisticInterlude", () => {
  it("shows the text and flowers immediately with reduced motion", () => {
    mockMotionPreference(true)
    Object.defineProperty(SVGElement.prototype, "getTotalLength", {
      configurable: true,
      value: () => 400
    })

    const { container } = render(<ArtisticInterlude />)
    const words = container.querySelectorAll(
      '[aria-label="like flowers in the breeze I sway"] span'
    )
    const flowers = container.querySelectorAll("[data-artistic-flowers] path")

    expect(words).toHaveLength(7)
    expect(flowers).toHaveLength(12)
    for (const flower of flowers) expect(flower).toBeVisible()
    for (const word of words) {
      expect(word).toBeVisible()
    }
  })
})
