import { act, fireEvent, render, screen } from "@testing-library/react"
import { gsap } from "gsap"
import { afterEach, expect, it, vi } from "vitest"
import { useSectionStep } from "../hooks/useSectionNavigation"
import { mockMotionPreference } from "../test/mockMotionPreference"
import StackedSectionTransition from "./StackedSectionTransition"

afterEach(() => {
  vi.useRealTimers()
  vi.restoreAllMocks()
})

it("finishes a single cover per wheel burst and reverses only the top panel", () => {
  mockMotionPreference(false)
  vi.useFakeTimers({ toFake: ["setTimeout", "clearTimeout"] })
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
  const hero = screen.getByRole("heading", { name: "Hero" }).parentElement
  const about = screen.getByText("About").parentElement
  const projects = screen.getByText("Projects")

  fireEvent.wheel(window, { deltaY: 16 })
  expect(animate).not.toHaveBeenCalled()
  fireEvent.wheel(window, { deltaY: 20 })
  expect(animate).toHaveBeenCalledWith(
    about,
    { yPercent: 100 },
    expect.objectContaining({
      yPercent: 0,
      duration: 0.85,
      ease: "power3.inOut"
    })
  )
  expect(hero?.style.transform).toBe("")
  act(() => {
    animate.mock.results[0]?.value.progress(1)
  })
  fireEvent.wheel(window, { deltaY: 80 })
  expect(animate).toHaveBeenCalledOnce()
  expect(projects).not.toBeVisible()

  act(() => vi.advanceTimersByTime(261))
  fireEvent.wheel(window, { deltaY: -80 })
  expect(animate).toHaveBeenLastCalledWith(
    about,
    { yPercent: 0 },
    expect.objectContaining({ yPercent: 100 })
  )
  act(() => {
    animate.mock.results[1]?.value.progress(1)
  })
  expect(hero).toHaveFocus()
  expect(about).not.toBeVisible()
})

it("accepts a fresh mouse wheel gesture as soon as a transition finishes", () => {
  mockMotionPreference(false)
  vi.useFakeTimers({ toFake: ["setTimeout", "clearTimeout"] })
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

  fireEvent.wheel(window, { deltaY: 3, deltaMode: 1 })
  expect(animate).toHaveBeenCalledOnce()

  act(() => vi.advanceTimersByTime(121))

  act(() => {
    animate.mock.results[0]?.value.progress(1)
  })
  fireEvent.wheel(window, { deltaY: 3, deltaMode: 1 })

  expect(animate).toHaveBeenCalledTimes(2)
})

it("absorbs trackpad momentum through a section transition", () => {
  mockMotionPreference(false)
  vi.useFakeTimers({ toFake: ["setTimeout", "clearTimeout"] })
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

  fireEvent.wheel(window, { deltaY: 3, deltaMode: 1 })
  for (let index = 0; index < 8; index += 1) {
    act(() => vi.advanceTimersByTime(100))
    fireEvent.wheel(window, { deltaY: 3, deltaMode: 1 })
  }
  act(() => {
    animate.mock.results[0]?.value.progress(1)
  })
  fireEvent.wheel(window, { deltaY: 3, deltaMode: 1 })
  expect(animate).toHaveBeenCalledOnce()

  act(() => vi.advanceTimersByTime(121))
  fireEvent.wheel(window, { deltaY: 3, deltaMode: 1 })

  expect(animate).toHaveBeenCalledTimes(2)
})

it("does not keep extending the input lock during a prolonged wheel stream", () => {
  mockMotionPreference(false)
  vi.useFakeTimers({ toFake: ["setTimeout", "clearTimeout", "Date"] })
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

  fireEvent.wheel(window, { deltaY: 3, deltaMode: 1 })
  for (let index = 0; index < 12; index += 1) {
    act(() => vi.advanceTimersByTime(100))
    fireEvent.wheel(window, { deltaY: 3, deltaMode: 1 })
  }

  act(() => {
    animate.mock.results[0]?.value.progress(1)
  })
  fireEvent.wheel(window, { deltaY: 3, deltaMode: 1 })

  expect(animate).toHaveBeenCalledTimes(2)
})

it("gives internal steps priority and handles touch and keyboard with reduced motion", () => {
  mockMotionPreference(true)
  const animate = vi.spyOn(gsap, "fromTo")
  const handleStep = vi.fn().mockReturnValueOnce(true)

  function About() {
    useSectionStep(handleStep)
    return <h2>About</h2>
  }

  render(
    <StackedSectionTransition
      sections={[
        { id: "hero", content: <h1>Hero</h1> },
        { id: "about", content: <About /> },
        { id: "projects", content: <h2>Projects</h2> }
      ]}
    />
  )

  const touch = { identifier: 1, clientX: 50, clientY: 100 }
  fireEvent.touchStart(window, { touches: [touch] })
  fireEvent.touchMove(window, { changedTouches: [{ ...touch, clientY: 45 }] })
  fireEvent.touchMove(window, { changedTouches: [{ ...touch, clientY: 5 }] })
  expect(screen.getByText("About").parentElement).toHaveFocus()
  expect(handleStep).not.toHaveBeenCalled()

  fireEvent.keyDown(window, { key: "PageDown" })
  fireEvent.keyDown(window, { key: "PageDown", repeat: true })
  expect(handleStep).toHaveBeenCalledOnce()
  expect(screen.getByText("Projects")).not.toBeVisible()

  fireEvent.keyDown(window, { key: "PageDown" })
  expect(screen.getByText("Projects").parentElement).toHaveFocus()
  expect(animate).not.toHaveBeenCalled()
})
