import { afterEach, beforeEach, expect, it, vi } from "vitest"
import { act, cleanup, render, screen } from "@testing-library/react"
import { gsap } from "gsap"
import { mockMotionPreference } from "../test/mockMotionPreference"
import IntroHero from "./IntroHero"

beforeEach(() => {
  sessionStorage.clear()
  vi.spyOn(window, "scrollTo").mockImplementation(() => {})
})

afterEach(() => {
  cleanup()
  vi.restoreAllMocks()
})

it("shows the editorial name and skips the opening for reduced motion", () => {
  mockMotionPreference(true)
  render(<IntroHero />)

  expect(
    screen.getByRole("heading", { name: "Wesal Ismail" })
  ).toBeInTheDocument()
  expect(screen.getByRole("link", { name: "Contact" })).toBeVisible()
  expect(screen.getByText("000")).not.toBeVisible()
  expect(document.documentElement.style.overflowY).not.toBe("scroll")
})

it("blocks navigation input until all intro tiles finish appearing", () => {
  mockMotionPreference(false)
  const timeline = gsap.timeline({ paused: true })
  const timelineTo = vi.spyOn(timeline, "to")
  vi.spyOn(gsap, "timeline").mockReturnValue(timeline)

  const { unmount } = render(<IntroHero />)

  expect(document.documentElement.style.overflowY).toBe("")

  const wheelEvent = new WheelEvent("wheel", { cancelable: true })
  window.dispatchEvent(wheelEvent)
  expect(wheelEvent.defaultPrevented).toBe(true)

  const keyboardEvent = new KeyboardEvent("keydown", {
    key: "PageDown",
    cancelable: true
  })
  window.dispatchEvent(keyboardEvent)
  expect(keyboardEvent.defaultPrevented).toBe(true)

  const entranceTween = timelineTo.mock.calls[2]?.[1] as
    { onComplete?: () => void } | undefined
  if (typeof entranceTween?.onComplete !== "function") {
    throw new Error("The tile entrance should signal intro completion")
  }

  const completeIntro = entranceTween.onComplete
  act(() => completeIntro())
  expect(document.documentElement.style.overflowY).toBe("")

  unmount()
  render(<IntroHero />)
  expect(screen.getByText("000")).not.toBeVisible()
  expect(timelineTo).toHaveBeenCalledTimes(3)
  timeline.kill()
})

it("fades the first name, last name, then breathing tiles", () => {
  mockMotionPreference(false)
  const timeline = gsap.timeline({ paused: true })
  const timelineTo = vi.spyOn(timeline, "to")
  const gsapSet = vi.spyOn(gsap, "set")
  vi.spyOn(gsap, "timeline").mockReturnValue(timeline)

  render(<IntroHero />)

  const tileTargets = timelineTo.mock.calls[2]?.[0]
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

  const entranceTween = timelineTo.mock.calls[2]?.[1]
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
