import { afterEach, beforeEach, expect, it, vi } from "vitest"
import { cleanup, render, screen } from "@testing-library/react"
import { gsap } from "gsap"
import { mockMotionPreference } from "../test/mockMotionPreference"
import IntroHero from "./IntroHero"

beforeEach(() => {
  vi.spyOn(window, "scrollTo").mockImplementation(() => {})
})

afterEach(() => {
  cleanup()
  vi.restoreAllMocks()
})

it("shows the Hero immediately with reduced motion", () => {
  mockMotionPreference(true)
  render(<IntroHero />)

  expect(
    screen.getByRole("heading", { name: "Wesal Ismail" })
  ).toBeInTheDocument()
  expect(screen.getByRole("link", { name: "Contact" })).toBeVisible()
  expect(screen.queryByText("000")).not.toBeInTheDocument()
  expect(document.documentElement.style.overflowY).not.toBe("scroll")
})

it("starts the Hero tile entrance immediately on mount and remount", () => {
  mockMotionPreference(false)
  const timeline = gsap.timeline({ paused: true })
  const timelineTo = vi.spyOn(timeline, "to")
  vi.spyOn(gsap, "timeline").mockReturnValue(timeline)

  const { unmount } = render(<IntroHero />)

  expect(timelineTo).toHaveBeenCalledOnce()
  expect(timelineTo.mock.calls[0]?.[2]).toBe(0)
  expect(screen.queryByText("000")).not.toBeInTheDocument()

  unmount()
  timelineTo.mockClear()
  render(<IntroHero />)
  expect(timelineTo).toHaveBeenCalledOnce()
  expect(timelineTo.mock.calls[0]?.[2]).toBe(0)
  expect(timelineTo.mock.calls[0]?.[1]).toMatchObject({
    opacity: 1,
    duration: 0.42,
    stagger: 0.07,
    ease: "power1.out"
  })
  timeline.kill()
})

it("fades the first name, last name, then breathing tiles", () => {
  mockMotionPreference(false)
  const timeline = gsap.timeline({ paused: true })
  const timelineTo = vi.spyOn(timeline, "to")
  const gsapSet = vi.spyOn(gsap, "set")
  vi.spyOn(gsap, "timeline").mockReturnValue(timeline)

  render(<IntroHero />)

  const tileTargets = timelineTo.mock.calls[0]?.[0]
  if (!Array.isArray(tileTargets)) {
    throw new Error("The entrance tween should target every tile")
  }

  const tileLetters = tileTargets.map((target: unknown) => {
    if (!(target instanceof HTMLElement)) {
      throw new Error("The entrance tween should target tile elements")
    }

    return target.textContent
  })

  expect(tileLetters).toEqual([
    "W",
    "E",
    "S",
    "A",
    "L",
    "I",
    "S",
    "M",
    "A",
    "I",
    "L",
    "",
    "",
    "",
    "",
    ""
  ])
  expect(gsapSet.mock.calls[0]?.[1]).toMatchObject({ opacity: 0 })

  const entranceTween = timelineTo.mock.calls[0]?.[1]
  expect(entranceTween).toMatchObject({
    opacity: 1,
    duration: 0.42,
    stagger: 0.07,
    ease: "power1.out"
  })
  expect(entranceTween).not.toHaveProperty("y")
  expect(entranceTween).not.toHaveProperty("scale")
  expect(entranceTween).not.toHaveProperty("rotationX")
  timeline.kill()
})
