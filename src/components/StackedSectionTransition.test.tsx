import { act, fireEvent, render, screen } from "@testing-library/react"
import { gsap } from "gsap"
import { afterEach, expect, it, vi } from "vitest"
import { mockMotionPreference } from "../test/mockMotionPreference"
import StackedSectionTransition from "./StackedSectionTransition"

afterEach(() => {
  vi.useRealTimers()
  vi.restoreAllMocks()
})

it("hands Hero to continuous flow after the About cover finishes", () => {
  mockMotionPreference(false)
  vi.useFakeTimers({ toFake: ["setTimeout", "clearTimeout"] })
  const animate = vi.spyOn(gsap, "fromTo")
  vi.spyOn(window, "scrollTo").mockImplementation(() => {})

  render(
    <StackedSectionTransition
      sections={[
        { id: "hero", content: <h1>Hero</h1> },
        { id: "about", content: <h2>About</h2> },
        { id: "projects", content: <h2>Projects</h2> }
      ]}
    />
  )

  fireEvent.wheel(window, { deltaY: 16 })
  fireEvent.wheel(window, { deltaY: 20 })
  expect(animate).toHaveBeenCalledOnce()

  act(() => {
    animate.mock.results[0]?.value.progress(1)
  })

  expect(screen.getByRole("heading", { name: "Hero" })).toBeVisible()
  expect(screen.getByRole("heading", { name: "About" })).toBeVisible()
  expect(screen.getByRole("heading", { name: "Projects" })).toBeVisible()
  expect(window.scrollTo).toHaveBeenCalledWith(0, window.innerHeight)
})

it("uses one cinematic wheel and then leaves subsequent scrolling unobstructed", () => {
  mockMotionPreference(true)
  vi.spyOn(window, "scrollTo").mockImplementation(() => {})
  const animate = vi.spyOn(gsap, "fromTo")

  render(
    <StackedSectionTransition
      sections={[
        { id: "hero", content: <h1>Hero</h1> },
        { id: "about", content: <h2>About</h2> },
        { id: "projects", content: <h2>Projects</h2> }
      ]}
    />
  )

  fireEvent.wheel(window, { deltaY: 80 })

  expect(screen.getByRole("heading", { name: "Projects" })).toBeVisible()
  expect(animate).not.toHaveBeenCalled()
})
