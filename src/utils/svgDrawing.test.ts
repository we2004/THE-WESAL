import { afterEach, describe, expect, it, vi } from "vitest"
import { prepareSvgPathsForDrawing } from "./svgDrawing"

afterEach(() => {
  vi.restoreAllMocks()
})

describe("prepareSvgPathsForDrawing", () => {
  it("hides each path and includes its rounded-cap extension in both dash values", () => {
    const path = document.createElementNS(
      "http://www.w3.org/2000/svg",
      "path"
    )
    path.style.strokeWidth = "4px"
    Object.defineProperty(path, "getTotalLength", { value: () => 100 })
    Object.defineProperty(path, "getScreenCTM", {
      value: () => ({ a: 2, b: 0, c: 0, d: 2 })
    })

    prepareSvgPathsForDrawing([path])

    expect(path.style.visibility).toBe("hidden")
    const dashValues = path.style.strokeDasharray
      .split(/\s+/)
      .map(Number.parseFloat)
    expect(dashValues).toEqual([101.5, 101.5])
    expect(Number.parseFloat(path.style.strokeDashoffset)).toBe(101.5)
  })
})
