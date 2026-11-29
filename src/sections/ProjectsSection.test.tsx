import { fireEvent, render, screen, within } from "@testing-library/react"
import { beforeEach, describe, expect, it } from "vitest"
import { mockMotionPreference } from "../test/mockMotionPreference"
import ProjectsSection from "./ProjectsSection"

beforeEach(() => {
  mockMotionPreference(true)
})

describe("ProjectsSection", () => {
  it("renders all project posters and their complete visible information", () => {
    render(<ProjectsSection />)

    expect(screen.getByRole("heading", { name: "WESAL BUILT" })).toBeVisible()
    expect(screen.getByRole("article", { name: "MeProject" })).toBeVisible()
    expect(screen.getByRole("article", { name: "TasksAssigner" })).toBeVisible()
    expect(
      screen.getByRole("article", { name: "Movie Explorer" })
    ).toBeVisible()

    expect(
      screen.queryByRole("navigation", { name: "Project progress" })
    ).not.toBeInTheDocument()
    expect(
      screen.queryByRole("button", { name: /View .* screenshot/ })
    ).not.toBeInTheDocument()
    expect(
      screen.queryByRole("navigation", { name: /screenshot navigation/ })
    ).not.toBeInTheDocument()

    const meProjectLinks = screen.getByRole("navigation", {
      name: "MeProject links"
    })
    expect(
      within(meProjectLinks).getByRole("link", { name: "GitHub" })
    ).toHaveAttribute("href", "https://github.com/we2004/MeProject")
    expect(
      within(meProjectLinks).getByRole("link", { name: "Live Demo" })
    ).toBeVisible()

    expect(
      screen.getByText(
        "React / TypeScript / Tailwind CSS / React Router / Axios / Day.js / REST API / JWT"
      )
    ).toBeVisible()
  })

  it("opens the screenshot gallery and restores focus on close", () => {
    render(<ProjectsSection />)

    const trigger = screen.getByRole("button", {
      name: "Open MeProject screenshot gallery"
    })
    trigger.focus()
    fireEvent.click(trigger)

    expect(screen.getByRole("dialog")).toBeVisible()
    expect(
      within(screen.getByRole("dialog")).getByText("01 / 03")
    ).toBeVisible()

    fireEvent.click(
      within(screen.getByRole("dialog")).getByRole("button", {
        name: "Next image"
      })
    )
    expect(
      within(screen.getByRole("dialog")).getByText("02 / 03")
    ).toBeVisible()

    fireEvent.click(
      within(screen.getByRole("dialog")).getByRole("button", {
        name: "Close"
      })
    )
    expect(screen.queryByRole("dialog")).not.toBeInTheDocument()
    expect(trigger).toHaveFocus()
  })
})
