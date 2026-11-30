import { act, render, screen, within } from "@testing-library/react"
import { gsap } from "gsap"
import { ScrollTrigger } from "gsap/ScrollTrigger"
import { afterEach, expect, it, vi } from "vitest"
import { mockMotionPreference } from "../test/mockMotionPreference"
import SkillsSection from "./SkillsSection"

afterEach(() => {
  vi.restoreAllMocks()
})

it("shows every toolkit label immediately with reduced motion", () => {
  mockMotionPreference(true)
  const createTrigger = vi.spyOn(ScrollTrigger, "create")

  render(<SkillsSection />)

  expect(screen.getByRole("heading", { name: "WESAL USES" })).toBeVisible()
  const categories = [
    [
      "Frontend",
      ["React", "TypeScript", "JavaScript", "HTML", "CSS", "Tailwind CSS"]
    ],
    ["Data & Integration", ["SQL", "REST APIs"]],
    ["Design & Automation", ["Figma", "n8n"]],
    ["Version Control", ["Git", "GitHub"]]
  ] as const

  expect(screen.getAllByRole("heading", { level: 3 })).toHaveLength(
    categories.length
  )
  categories.forEach(([title, names]) => {
    expect(screen.getByRole("heading", { name: title })).toBeVisible()
    const category = screen.getByRole("list", { name: title })
    const tiles = within(category).getAllByRole("listitem")
    expect(tiles).toHaveLength(names.length)
    names.forEach((name, index) => {
      expect(within(tiles[index]).getByText(name)).toBeVisible()
    })
  })
  expect(createTrigger).not.toHaveBeenCalled()
})

it("settles the toolkit on viewport entry without a pin or scroll scrubbing", () => {
  mockMotionPreference(false)
  const createTrigger = vi.spyOn(ScrollTrigger, "create")
  const createTimeline = vi.spyOn(gsap, "timeline")

  render(<SkillsSection />)

  const firstTile = screen.getAllByRole("listitem")[0]
  const firstCategory = screen.getByRole("heading", {
    name: "Frontend"
  }).parentElement
  expect(firstCategory).toHaveStyle({ opacity: "0" })
  expect(firstTile).toHaveStyle({ opacity: "0" })
  const options = createTrigger.mock.calls[0]?.[0]
  expect(options).toMatchObject({ start: "top bottom", once: true })
  expect(options).not.toHaveProperty("pin")
  expect(options).not.toHaveProperty("scrub")

  act(() => {
    const trigger = createTrigger.mock.results[0].value
    options?.onEnter?.(trigger)
    createTimeline.mock.results[0].value.progress(1)
  })

  expect(firstCategory).toHaveStyle({ opacity: "1" })
  expect(firstTile).toHaveStyle({ opacity: "1" })
  expect(firstTile.style.transform).toBe("")
})
