import { act, fireEvent, render, screen, waitFor } from "@testing-library/react"
import { gsap } from "gsap"
import { afterEach, expect, it, vi } from "vitest"
import { mockMotionPreference } from "../test/mockMotionPreference"
import AboutSection from "../sections/AboutSection"
import StackedSectionTransition from "./StackedSectionTransition"

afterEach(() => {
  vi.restoreAllMocks()
  vi.unstubAllGlobals()
})

const sections = [
  { id: "hero", content: <h1>Hero</h1> },
  { id: "about", content: <AboutSection /> },
  { id: "projects", content: <h2>Projects</h2> }
]

it("keeps mounted sections and unlocks at About after four discrete reveals", async () => {
  mockMotionPreference(false)
  vi.stubGlobal("ResizeObserver", undefined)
  const getTotalLength = Object.getOwnPropertyDescriptor(
    SVGElement.prototype,
    "getTotalLength"
  )
  Object.defineProperty(SVGElement.prototype, "getTotalLength", {
    configurable: true,
    value: () => 1200
  })
  const animate = vi.spyOn(gsap, "to")
  const scroll = vi.spyOn(window, "scrollTo").mockImplementation(() => {})

  try {
    render(<StackedSectionTransition sections={sections} />)
    const about = screen.getByText("WESAL")
    const projects = screen.getByText("Projects")

    fireEvent.wheel(window, { deltaY: 16 })
    fireEvent.wheel(window, { deltaY: 20 })
    const cover = animate.mock.results.at(-1)?.value
    act(() => {
      cover.progress(1)
    })
    const scrollCalls = scroll.mock.calls.length

    expect(screen.getByRole("heading", { name: "WESAL" })).toBe(about)
    expect(screen.getByText("Projects")).toBe(projects)
    expect(document.documentElement).toHaveClass("section-scroll-locked")
    expect(about).toHaveStyle({ opacity: "0" })

    const blocks = [
      about,
      screen.getByText(/^Is a Software Engineering/),
      screen.getByText(/^Is currently drawn/),
      screen.getByText(/^Enjoys learning/)
    ]
    for (const block of blocks) {
      expect(block).toHaveStyle({ opacity: "0" })
      fireEvent.keyDown(window, { key: "ArrowDown" })
      await waitFor(() => expect(block).toHaveStyle({ opacity: "1" }))
    }

    await waitFor(() => {
      expect(document.documentElement).not.toHaveClass("section-scroll-locked")
    })
    expect(scroll).toHaveBeenCalledTimes(scrollCalls)
  } finally {
    if (getTotalLength) {
      Object.defineProperty(
        SVGElement.prototype,
        "getTotalLength",
        getTotalLength
      )
    } else {
      Reflect.deleteProperty(SVGElement.prototype, "getTotalLength")
    }
  }
})

it("leaves scrolling native with reduced motion", () => {
  mockMotionPreference(true)
  const animate = vi.spyOn(gsap, "to")

  render(<StackedSectionTransition sections={sections} />)

  const wheel = new WheelEvent("wheel", { deltaY: 80, cancelable: true })
  window.dispatchEvent(wheel)

  expect(screen.getByRole("heading", { name: "Projects" })).toBeVisible()
  expect(wheel.defaultPrevented).toBe(false)
  expect(animate).not.toHaveBeenCalled()
})
