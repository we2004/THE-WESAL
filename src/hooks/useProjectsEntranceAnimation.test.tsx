import { render, renderHook } from "@testing-library/react"
import { gsap } from "gsap"
import { afterEach, describe, expect, it, vi } from "vitest"
import { SectionNavigationContext } from "./useSectionNavigation"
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
  it("plays the poster entrance once and preserves it while covered", () => {
    mockMotionPreference(false)
    const refs = createRefs()
    const timeline = gsap.timeline()
    const timelineFactory = vi.spyOn(gsap, "timeline").mockReturnValue(timeline)
    const to = vi.spyOn(timeline, "to")
    const register = () => () => {}

    function Entrance() {
      useProjectsEntranceAnimation(refs)
      return null
    }

    const chapter = (phase: "before" | "active" | "covered") => (
      <SectionNavigationContext.Provider value={{ phase, index: 2, register }}>
        <Entrance />
      </SectionNavigationContext.Provider>
    )

    const { rerender } = render(chapter("before"))
    expect(timelineFactory).not.toHaveBeenCalled()

    rerender(chapter("active"))
    expect(timelineFactory).toHaveBeenCalledOnce()
    expect(to).toHaveBeenCalledTimes(4)

    timeline.progress(1)
    rerender(chapter("covered"))
    rerender(chapter("active"))

    expect(timelineFactory).toHaveBeenCalledOnce()
  })

  it("shows every poster element immediately with reduced motion", () => {
    mockMotionPreference(true)
    const refs = createRefs()
    const timelineFactory = vi.spyOn(gsap, "timeline")

    renderHook(() =>
      useProjectsEntranceAnimation({
        ...refs,
        sectionRef: refs.sectionRef
      })
    )

    expect(timelineFactory).not.toHaveBeenCalled()
  })
})
