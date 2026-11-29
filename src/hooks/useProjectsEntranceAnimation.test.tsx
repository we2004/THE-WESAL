import { renderHook } from "@testing-library/react"
import { gsap } from "gsap"
import { afterEach, describe, expect, it, vi } from "vitest"
import { mockMotionPreference } from "../test/mockMotionPreference"
import useProjectsEntranceAnimation from "./useProjectsEntranceAnimation"

afterEach(() => {
  vi.restoreAllMocks()
})

function createRefs() {
  return {
    sectionRef: { current: document.createElement("section") },
    markerRef: { current: document.createElement("p") },
    wesalRef: { current: document.createElement("span") },
    builtRef: { current: document.createElement("span") },
    posterRefs: {
      current: [
        document.createElement("div"),
        document.createElement("div"),
        document.createElement("div")
      ]
    }
  }
}

describe("useProjectsEntranceAnimation", () => {
  it("shows the editorial heading and posters immediately with reduced motion", () => {
    mockMotionPreference(true)
    const refs = createRefs()
    const timelineFactory = vi.spyOn(gsap, "timeline")

    renderHook(() => useProjectsEntranceAnimation(refs))

    expect(timelineFactory).not.toHaveBeenCalled()
    expect(refs.markerRef.current.style.visibility).toBe("inherit")
    for (const poster of refs.posterRefs.current) {
      expect(poster.style.visibility).toBe("inherit")
    }
  })
})
