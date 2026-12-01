import { createContext, useContext, useLayoutEffect } from "react"

export type SectionStep = {
  direction: -1 | 1
  axis: "vertical" | "horizontal" | "edge"
}

type StepHandler = (step: SectionStep) => boolean

type SectionNavigation = {
  phase: "before" | "entering" | "active"
  isInFlow: boolean
  finish: () => void
  navigateTo: (target: HTMLElement) => void
  index: number
  register: (index: number, handler: StepHandler) => () => void
}

export const SectionNavigationContext = createContext<SectionNavigation | null>(
  null
)

export function useSectionNavigation() {
  return useContext(SectionNavigationContext)
}

export function useSectionStep(handler: StepHandler) {
  const section = useContext(SectionNavigationContext)
  const index = section?.index
  const register = section?.register

  useLayoutEffect(() => {
    if (index !== undefined) return register?.(index, handler)
  }, [handler, index, register])
}
