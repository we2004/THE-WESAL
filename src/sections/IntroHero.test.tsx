import { expect, it } from "vitest"
import { render, screen } from "@testing-library/react"
import IntroHero from "./IntroHero"

it("shows the editorial name and skips the opening for reduced motion", () => {
  Object.defineProperty(window, "matchMedia", {
    configurable: true,
    value: () => ({
      matches: true,
      media: "(prefers-reduced-motion: reduce)",
      onchange: null,
      addListener: () => {},
      removeListener: () => {},
      addEventListener: () => {},
      removeEventListener: () => {},
      dispatchEvent: () => false
    })
  })

  render(<IntroHero />)

  expect(
    screen.getByRole("heading", { name: "Wesal Ismail" })
  ).toBeInTheDocument()
  expect(screen.getByRole("link", { name: "Contact" })).toBeVisible()
  expect(screen.getByText("000")).not.toBeVisible()
})
