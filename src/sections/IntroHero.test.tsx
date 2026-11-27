import { expect, it, vi } from "vitest"
import { render, screen } from "@testing-library/react"
import { gsap } from "gsap"
import IntroHero from "./IntroHero"

function setMotionPreference(matches: boolean) {
  Object.defineProperty(window, "matchMedia", {
    configurable: true,
    value: () => ({
      matches,
      media: "(prefers-reduced-motion: reduce)",
      onchange: null,
      addListener: () => {},
      removeListener: () => {},
      addEventListener: () => {},
      removeEventListener: () => {},
      dispatchEvent: () => false
    })
  })
}

it("shows the editorial name and skips the opening for reduced motion", () => {
  setMotionPreference(true)
  render(<IntroHero />)

  expect(
    screen.getByRole("heading", { name: "Wesal Ismail" })
  ).toBeInTheDocument()
  expect(screen.getByRole("link", { name: "Contact" })).toBeVisible()
  expect(screen.getByText("000")).not.toBeVisible()
})

it("fades the first name, last name, then breathing tiles", () => {
  setMotionPreference(false)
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
