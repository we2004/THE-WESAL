import { fireEvent, render, screen, within } from "@testing-library/react"
import { afterEach, beforeEach, describe, expect, it, vi } from "vitest"
import {
  SectionNavigationContext,
  type SectionStep
} from "../hooks/useSectionNavigation"
import { mockMotionPreference } from "../test/mockMotionPreference"
import ProjectsSection from "./ProjectsSection"

const originalGetTotalLength = Object.getOwnPropertyDescriptor(
  SVGElement.prototype,
  "getTotalLength"
)

beforeEach(() => {
  mockMotionPreference(true)
  vi.spyOn(window, "scrollTo").mockImplementation(() => {})
  Object.defineProperty(SVGElement.prototype, "getTotalLength", {
    configurable: true,
    value: () => 400
  })
})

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
  document.documentElement.style.overflow = ""
  document.body.style.overflow = ""
})

describe("ProjectsSection", () => {
  it("renders project information and its available actions", () => {
    render(<ProjectsSection />)

    expect(screen.getByRole("heading", { name: "WESAL BUILT" })).toBeVisible()
    expect(
      screen.queryByRole("navigation", {
        name: "Project showcase navigation"
      })
    ).not.toBeInTheDocument()
    expect(
      screen.getByRole("navigation", { name: "Project progress" })
    ).toBeVisible()
    const butterflyPaths = screen
      .getByRole("region", {
        name: "Project showcase. Use arrow keys to navigate."
      })
      .querySelectorAll('svg[aria-hidden="true"] path')
    expect(butterflyPaths).toHaveLength(2)
    for (const path of butterflyPaths) {
      expect(path.getAttribute("fill")).toBe("none")
      expect(path.getAttribute("d")?.match(/[Mm]/g)).toHaveLength(1)
    }
    expect(screen.getByRole("heading", { name: "MeProject" })).toBeVisible()
    const meProjectLinks = screen.getByRole("navigation", {
      name: "MeProject links"
    })
    expect(
      within(meProjectLinks).getByRole("link", { name: "GitHub" })
    ).toHaveAttribute("href", "https://github.com/we2004/MeProject")
    expect(screen.getByRole("article", { name: "TasksAssigner" })).toBeVisible()
    expect(screen.getByRole("link", { name: /View More/ })).toBeVisible()
    expect(
      screen.queryByRole("navigation", {
        name: "TasksAssigner screenshot navigation"
      })
    ).not.toBeInTheDocument()
    expect(
      screen.getByText(
        "React / TypeScript / Tailwind CSS / React Router / Axios / Day.js / REST API / JWT"
      )
    ).toBeVisible()
    expect(
      screen.getByRole("heading", { name: "Movie Explorer" })
    ).toBeVisible()
    expect(
      screen.getAllByRole("button", { name: /View .* screenshot/ })
    ).toHaveLength(3)
    expect(
      screen.getByRole("navigation", {
        name: "MeProject screenshot navigation"
      })
    ).toBeVisible()
    expect(
      screen.getByRole("navigation", {
        name: "Movie Explorer screenshot navigation"
      })
    ).toBeVisible()
  })

  it("allows backward section navigation while the butterfly entrance draws", () => {
    mockMotionPreference(false)
    const register = vi.fn<
      (index: number, handler: (step: SectionStep) => boolean) => () => void
    >(() => () => {})

    render(
      <SectionNavigationContext.Provider
        value={{ phase: "active", index: 2, register }}
      >
        <ProjectsSection />
      </SectionNavigationContext.Provider>
    )

    const handler = register.mock.calls.find(([index]) => index === 2)?.[1]
    expect(handler?.({ direction: -1, axis: "vertical" })).toBe(false)
  })

  it("switches the featured project's screenshot independently", () => {
    render(<ProjectsSection />)

    fireEvent.click(
      screen.getByRole("button", { name: "Next MeProject screenshot" })
    )
    fireEvent.click(
      screen.getByRole("button", { name: "View MeProject screenshot 2" })
    )

    expect(
      within(screen.getByRole("dialog")).getByRole("img", {
        name: "MeProject task list with status and priority filters"
      })
    ).toBeVisible()
  })

  it("opens the selected screenshot, navigates, and restores scrolling on close", () => {
    render(<ProjectsSection />)
    fireEvent.click(
      screen.getByRole("button", {
        name: "View MeProject screenshot 1"
      })
    )

    expect(screen.getByRole("dialog")).toBeVisible()
    expect(document.documentElement.style.overflow).toBe("hidden")
    expect(document.body.style.overflow).toBe("hidden")
    expect(
      within(screen.getByRole("dialog")).getByRole("img", {
        name: "MeProject dashboard with task totals and upcoming projects"
      })
    ).toHaveAttribute("src", "/images/projects/meproject/01.png")

    fireEvent.click(screen.getByRole("button", { name: "Next image" }))

    expect(
      within(screen.getByRole("dialog")).getByRole("img", {
        name: "MeProject task list with status and priority filters"
      })
    ).toHaveAttribute("src", "/images/projects/meproject/02.png")

    fireEvent.click(screen.getByRole("button", { name: "Previous image" }))

    expect(
      within(screen.getByRole("dialog")).getByRole("img", {
        name: "MeProject dashboard with task totals and upcoming projects"
      })
    ).toHaveAttribute("src", "/images/projects/meproject/01.png")

    const closeButton = screen.getByRole("button", { name: "Close" })
    const nextButton = screen.getByRole("button", { name: "Next image" })
    closeButton.focus()
    fireEvent.keyDown(document, { key: "Tab", shiftKey: true })
    expect(nextButton).toHaveFocus()
    fireEvent.keyDown(document, { key: "Tab" })
    expect(closeButton).toHaveFocus()

    fireEvent.keyDown(document, { key: "Escape" })

    expect(screen.queryByRole("dialog")).not.toBeInTheDocument()
    expect(document.documentElement.style.overflow).toBe("")
    expect(document.body.style.overflow).toBe("")
  })

  it("closes the image viewer when the backdrop is clicked", () => {
    render(<ProjectsSection />)
    fireEvent.click(
      screen.getByRole("button", {
        name: "View MeProject screenshot 1"
      })
    )

    const backdrop = screen.getByRole("dialog").parentElement
    if (!backdrop) throw new Error("Expected the image viewer backdrop")
    fireEvent.click(backdrop)

    expect(screen.queryByRole("dialog")).not.toBeInTheDocument()
  })
})
