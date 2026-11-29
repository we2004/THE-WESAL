import { act, render } from "@testing-library/react"
import { afterEach, describe, expect, it, vi } from "vitest"
import {
  SectionNavigationContext,
  type SectionStep
} from "../hooks/useSectionNavigation"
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
  it("reveals the text first, starts the breeze second, and preserves them", () => {
    mockMotionPreference(true)
    Object.defineProperty(SVGElement.prototype, "getTotalLength", {
      configurable: true,
      value: () => 400
    })

    const register = vi.fn<
      (index: number, handler: (step: SectionStep) => boolean) => () => void
    >(() => () => {})

    const { container } = render(
      <SectionNavigationContext.Provider
        value={{ phase: "active", index: 3, register }}
      >
        <ArtisticInterlude />
      </SectionNavigationContext.Provider>
    )

    const step = register.mock.lastCall?.[1]
    const down = { direction: 1, axis: "vertical" } as const
    const words = container.querySelectorAll(
      '[aria-label="like flowers in the breeze I sway"] span'
    )
    const flowers = container.querySelectorAll("svg[aria-hidden=true] path")

    expect(words).toHaveLength(7)
    expect(flowers).toHaveLength(12)
    for (const word of words) {
      expect(word).toHaveStyle({ opacity: "0.15" })
    }

    act(() => {
      expect(step?.(down)).toBe(true)
      expect(step?.(down)).toBe(true)
      expect(step?.(down)).toBe(false)
      expect(step?.({ direction: -1, axis: "vertical" })).toBe(false)
    })

    for (const word of words) {
      expect(word).toHaveStyle({ opacity: "1" })
    }
  })
})
