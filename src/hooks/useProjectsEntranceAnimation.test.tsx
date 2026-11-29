import { render, renderHook } from "@testing-library/react"
import { gsap } from "gsap"
import { SectionNavigationContext } from "./useSectionNavigation"
import { afterEach, describe, expect, it, vi } from "vitest"
import { mockMotionPreference } from "../test/mockMotionPreference"
import useProjectsEntranceAnimation from "./useProjectsEntranceAnimation"

const originalGetTotalLength = Object.getOwnPropertyDescriptor(
  SVGElement.prototype,
  "getTotalLength"
)

function createPath() {
  const path = document.createElementNS(
    "http://www.w3.org/2000/svg",
    "path"
  ) as SVGPathElement
  Object.defineProperty(path, "getTotalLength", {
    configurable: true,
    value: () => 400
  })
  return path
}

function createRefs() {
  const section = document.createElement("section")
  const marker = document.createElement("p")
  const wesal = document.createElement("span")
  const built = document.createElement("span")
  const progress = document.createElement("nav")
  const track = document.createElement("div")
  const topButterfly = createPath()
  const bottomButterfly = createPath()

  return {
    bottomButterflyRef: { current: bottomButterfly },
    builtRef: { current: built },
    markerRef: { current: marker },
    progressRef: { current: progress },
    sectionRef: { current: section },
    topButterflyRef: { current: topButterfly },
    trackRef: { current: track },
    wesalRef: { current: wesal },
    topButterfly,
    bottomButterfly
  }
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

describe("useProjectsEntranceAnimation", () => {
  it("keeps the entrance complete at the first project and replays after About is uncovered", () => {
    mockMotionPreference(false)
    const refs = createRefs()
    const timeline = gsap.timeline()
    const timelineFactory = vi.spyOn(gsap, "timeline").mockReturnValue(timeline)
    const to = vi.spyOn(timeline, "to")
    const fromTo = vi.spyOn(timeline, "fromTo")
    const kill = vi.spyOn(timeline, "kill")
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
    expect(to).toHaveBeenCalledTimes(3)
    const butterflyDraws = fromTo.mock.calls.filter(
      ([target]) =>
        target === refs.topButterfly || target === refs.bottomButterfly
    )
    expect(butterflyDraws).toHaveLength(2)
    expect(
      butterflyDraws.map(([, , vars, position]) => ({
        duration: vars.duration,
        ease: vars.ease,
        position
      }))
    ).toEqual([
      { duration: 4.5, ease: "power1.inOut", position: 0.12 },
      { duration: 4.5, ease: "power1.inOut", position: 0.12 }
    ])

    timeline.progress(1)
    rerender(chapter("active"))
    rerender(chapter("covered"))
    rerender(chapter("active"))

    expect(kill).not.toHaveBeenCalled()
    expect(timelineFactory).toHaveBeenCalledOnce()
    for (const ref of [
      refs.markerRef,
      refs.wesalRef,
      refs.builtRef,
      refs.trackRef,
      refs.progressRef
    ]) {
      expect(ref.current.style.visibility).toBe("inherit")
    }
    expect(Number.parseFloat(refs.topButterfly.style.strokeDashoffset)).toBe(0)
    expect(Number.parseFloat(refs.bottomButterfly.style.strokeDashoffset)).toBe(
      0
    )

    rerender(chapter("before"))

    expect(kill).toHaveBeenCalledOnce()
    expect(Number.parseFloat(refs.topButterfly.style.strokeDashoffset)).toBe(
      400
    )
    expect(Number.parseFloat(refs.bottomButterfly.style.strokeDashoffset)).toBe(
      400
    )

    rerender(chapter("active"))

    expect(timelineFactory).toHaveBeenCalledTimes(2)
  })

  it("shows all entrance elements immediately when reduced motion is enabled", () => {
    mockMotionPreference(true)
    const refs = createRefs()
    const timelineFactory = vi.spyOn(gsap, "timeline")

    renderHook(() => useProjectsEntranceAnimation(refs))

    expect(timelineFactory).not.toHaveBeenCalled()
    expect(refs.markerRef.current.style.opacity).toBe("1")
    expect(refs.trackRef.current.style.opacity).toBe("1")
    expect(Number.parseFloat(refs.topButterfly.style.strokeDashoffset)).toBe(0)
    expect(Number.parseFloat(refs.bottomButterfly.style.strokeDashoffset)).toBe(
      0
    )
  })
})
