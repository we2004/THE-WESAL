export function syncPinnedSectionWidth(section: HTMLElement) {
  const spacer = section.parentElement
  const container = spacer?.parentElement

  if (!spacer?.classList.contains("pin-spacer") || !container) return

  const availableWidth = Math.min(
    document.documentElement.clientWidth,
    container.getBoundingClientRect().width
  )

  section.style.maxInlineSize = `${availableWidth}px`
  spacer.style.width = `${availableWidth}px`
}
