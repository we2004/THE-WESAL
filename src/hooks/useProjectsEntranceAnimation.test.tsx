import { renderHook } from "@testing-library/react"
import { gsap } from "gsap"
import { ScrollTrigger } from "gsap/ScrollTrigger"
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
    const triggerFactory = vi
      .spyOn(ScrollTrigger, "create")
      .mockReturnValue({} as ReturnType<typeof ScrollTrigger.create>)
    const timeline = gsap.timeline()
    const timelineFactory = vi.spyOn(gsap, "timeline").mockReturnValue(timeline)
    const to = vi.spyOn(timeline, "to")
    const fromTo = vi.spyOn(timeline, "fromTo")
    const kill = vi.spyOn(timeline, "kill")
    const bounds = vi.spyOn(refs.sectionRef.current, "getBoundingClientRect")
    const trigger = {
      scroll: () => 1000,
      end: 1000
    } as ScrollTrigger

    renderHook(() => useProjectsEntranceAnimation(refs))

    const options = triggerFactory.mock.calls[0]?.[0]
    if (
      !options ||
      typeof options.onLeave !== "function" ||
      typeof options.onLeaveBack !== "function"
    ) {
      throw new Error("Expected Projects entrance callbacks")
    }

    expect(options.start).toBe("top bottom")
    expect(options.end).toBe("top top")
    options.onLeave(trigger)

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
    bounds.mockReturnValue(new DOMRect(0, 1, 800, 1600))
    options.onLeaveBack(trigger)
    options.onRefresh?.(trigger)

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

    bounds.mockReturnValue(new DOMRect(0, window.innerHeight, 800, 1600))
    options.onLeaveBack(trigger)

    expect(kill).toHaveBeenCalledOnce()
    expect(Number.parseFloat(refs.topButterfly.style.strokeDashoffset)).toBe(
      400
    )
    expect(Number.parseFloat(refs.bottomButterfly.style.strokeDashoffset)).toBe(
      400
    )

    options.onLeave(trigger)

    expect(timelineFactory).toHaveBeenCalledTimes(2)
  })

  it("shows all entrance elements immediately when reduced motion is enabled", () => {
    mockMotionPreference(true)
    const refs = createRefs()
    const triggerFactory = vi.spyOn(ScrollTrigger, "create")

    renderHook(() => useProjectsEntranceAnimation(refs))

    expect(triggerFactory).not.toHaveBeenCalled()
    expect(refs.markerRef.current.style.opacity).toBe("1")
    expect(refs.trackRef.current.style.opacity).toBe("1")
    expect(Number.parseFloat(refs.topButterfly.style.strokeDashoffset)).toBe(0)
    expect(Number.parseFloat(refs.bottomButterfly.style.strokeDashoffset)).toBe(
      0
    )
  })
})
