import { describe, expect, it, vi } from "vitest"
import { syncPinnedSectionWidth } from "./syncPinnedSectionWidth"

describe("syncPinnedSectionWidth", () => {
  it("limits the pinned spacer to the narrower viewport or parent width", () => {
    const container = document.createElement("main")
    const spacer = document.createElement("div")
    const section = document.createElement("div")
    spacer.classList.add("pin-spacer")
    container.append(spacer)
    spacer.append(section)
    vi.spyOn(container, "getBoundingClientRect").mockReturnValue(
      new DOMRect(0, 0, 800, 600)
    )
    Object.defineProperty(document.documentElement, "clientWidth", {
      configurable: true,
      value: 900
    })

    syncPinnedSectionWidth(section)

    expect(section.style.maxInlineSize).toBe("800px")
    expect(spacer.style.width).toBe("800px")
  })

  it("does nothing when the section is not inside a pin spacer", () => {
    const section = document.createElement("div")

    syncPinnedSectionWidth(section)

    expect(section.style.maxInlineSize).toBe("")
  })
})
