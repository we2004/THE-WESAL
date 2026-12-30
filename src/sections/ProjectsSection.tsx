import { useCallback, useEffect, useRef, useState, type FocusEvent } from "react"
import ProjectShowcaseCard from "../components/projects/ProjectShowcaseCard"
import ProjectLightbox from "../components/projects/ProjectLightbox"
import ProjectsBackgroundFlowers from "../components/projects/ProjectsBackgroundFlowers"
import useProjectsEntranceAnimation from "../hooks/useProjectsEntranceAnimation"
import { projects } from "../data/projects"
import type { Project } from "../types/projects"
import { getSmoothScroll } from "../hooks/useSmoothScroll"

type OpenImage = { project: Project; screenshotIndex: number; restoreScrollY: number }
const desktopQuery = "(min-width: 64rem) and (prefers-reduced-motion: no-preference)"
const reducedMotionQuery = "(prefers-reduced-motion: reduce)"
function ProjectsSection() {
  const sectionRef = useRef<HTMLElement>(null)
  const backgroundContainerRef = useRef<HTMLDivElement>(null)
  const trackRef = useRef<HTMLDivElement>(null)
  const markerRef = useRef<HTMLParagraphElement>(null)
  const wesalRef = useRef<HTMLSpanElement>(null)
  const builtRef = useRef<HTMLSpanElement>(null)
  const posterRefs = useRef<HTMLDivElement[]>([])
  const keyboardNavigation = useRef(false)
  const [openImage, setOpenImage] = useState<OpenImage | null>(null)
  const [reduceMotion, setReduceMotion] = useState(() => window.matchMedia(reducedMotionQuery).matches)
  const [activeProject, setActiveProject] = useState(0)
  const handleCloseLightbox = useCallback(() => setOpenImage(null), [])
  const handleNavigateLightbox = useCallback((direction: -1 | 1) => {
    setOpenImage((current) => current ? { ...current, screenshotIndex: Math.max(0, Math.min(current.project.screenshots.length - 1, current.screenshotIndex + direction)) } : current)
  }, [])

  useEffect(() => {
    const query = window.matchMedia(reducedMotionQuery)
    const update = () => setReduceMotion(query.matches)
    query.addEventListener("change", update)
    return () => query.removeEventListener("change", update)
  }, [])
  useProjectsEntranceAnimation({ sectionRef, markerRef, wesalRef, builtRef, posterRefs })

  useEffect(() => {
    const handleKeyDown = (event: KeyboardEvent) => {
      if (event.key === "Tab") keyboardNavigation.current = true
    }
    const handlePointerDown = () => {
      keyboardNavigation.current = false
    }

    window.addEventListener("keydown", handleKeyDown, true)
    window.addEventListener("pointerdown", handlePointerDown, true)
    return () => {
      window.removeEventListener("keydown", handleKeyDown, true)
      window.removeEventListener("pointerdown", handlePointerDown, true)
    }
  }, [])

  useEffect(() => {
    const section = sectionRef.current
    const track = trackRef.current
    if (!section || !track) return
    let distance = 0
    const media = window.matchMedia(desktopQuery)
    const handleResize = () => update(true)
    const handleMediaChange = () => update(false)
    const update = (preserveProgress = false) => {
      if (!media.matches) {
        section.style.removeProperty("block-size")
        track.style.removeProperty("transform")
        distance = 0
        return
      }
      const oldDistance = distance
      const rect = section.getBoundingClientRect()
      const wasPinned = rect.top <= 1 && rect.bottom >= window.innerHeight - 1
      const oldProgress = oldDistance > 0 ? Math.max(0, Math.min(1, -rect.top / oldDistance)) : 0
      distance = Math.max(0, track.scrollWidth - section.clientWidth)
      section.style.blockSize = `calc(100svh + ${distance}px)`
      if (preserveProgress && wasPinned && oldDistance > 0 && Math.abs(distance - oldDistance) > 1) {
        const sectionTop = window.scrollY + rect.top
        const nextY = sectionTop + oldProgress * distance
        const lenis = getSmoothScroll()
        if (lenis) lenis.scrollTo(nextY, { immediate: true, force: true })
        else window.scrollTo({ top: nextY, behavior: "instant" })
      }
      renderPosition()
    }
    const renderPosition = () => {
      if (!media.matches || distance <= 0) {
        track.style.removeProperty("transform")
        return
      }
      const sectionTop = window.scrollY + section.getBoundingClientRect().top
      const progress = Math.max(0, Math.min(1, (window.scrollY - sectionTop) / distance))
      const rtl = getComputedStyle(section).direction === "rtl"
      const offset = rtl ? -distance + progress * distance : -progress * distance
      track.style.transform = `translate3d(${offset}px, 0, 0)`
    }
    const observer = new ResizeObserver(() => update(true))
    observer.observe(track)
    observer.observe(section)
    window.addEventListener("scroll", renderPosition, { passive: true })
    window.addEventListener("resize", handleResize)
    media.addEventListener("change", handleMediaChange)
    update()
    return () => {
      observer.disconnect()
      window.removeEventListener("scroll", renderPosition)
      window.removeEventListener("resize", handleResize)
      media.removeEventListener("change", handleMediaChange)
      section.style.removeProperty("block-size")
      track.style.removeProperty("transform")
    }
  }, [reduceMotion])

  const revealFocusedProject = useCallback((event: FocusEvent<HTMLElement>) => {
    const target = event.target
    const section = sectionRef.current
    const track = trackRef.current
    if (!keyboardNavigation.current || !section || !track || !(target instanceof HTMLElement) || !window.matchMedia(desktopQuery).matches) return
    const panel = target.closest<HTMLElement>("[data-project-panel]")
    if (!panel) return
    setActiveProject(Number(panel.dataset.projectIndex ?? 0))
    requestAnimationFrame(() => {
      const rect = panel.getBoundingClientRect()
      const viewportRight = section.clientWidth
      let translation = 0
      if (rect.left < 0) translation = -rect.left
      else if (rect.right > viewportRight) translation = viewportRight - rect.right
      if (!translation) return

      const direction = getComputedStyle(section).direction === "rtl" ? 1 : -1
      const distance = Math.max(0, track.scrollWidth - section.clientWidth)
      if (!distance) return
      const sectionTop = window.scrollY + section.getBoundingClientRect().top
      const progress = Math.max(
        0,
        Math.min(1, -section.getBoundingClientRect().top / distance)
      )
      const destination = Math.max(
        sectionTop,
        Math.min(
          sectionTop + distance,
          sectionTop + progress * distance + translation / direction
        )
      )
      const lenis = getSmoothScroll()
      if (lenis) lenis.scrollTo(destination, { duration: 0.4, force: true })
      else window.scrollTo({ top: destination, behavior: "smooth" })
    })
  }, [])

  const desktopLayout = !reduceMotion
  return <section ref={sectionRef} className="relative isolate min-h-svh overflow-x-clip text-deep-slate lg:min-h-0" aria-labelledby="projects-title">
    <div ref={backgroundContainerRef} className={`relative z-10 ${desktopLayout ? "lg:sticky lg:top-0 lg:flex lg:h-svh lg:flex-col lg:overflow-hidden" : ""}`}>
      <ProjectsBackgroundFlowers containerRef={backgroundContainerRef} sectionRef={sectionRef} desktopEnabled={desktopLayout} />
      <header className={`relative z-10 flex w-full shrink-0 flex-col justify-center px-4 py-8 xs:px-6 md:px-8 ${desktopLayout ? "lg:px-[clamp(2rem,5vw,6rem)] lg:pb-[clamp(1.75rem,3svh,2.75rem)] lg:pt-[clamp(1rem,3svh,2.25rem)]" : ""}`}>
          <p ref={markerRef} className="m-0 text-[clamp(0.625rem,0.8vw,0.875rem)] font-light tracking-[0.16em]">//02</p>
          <h2 id="projects-title" aria-label="PROJECTS" className="mt-4 whitespace-nowrap font-display text-[clamp(2rem,7.8vw,7.5rem)] leading-[0.82] tracking-[-0.085em] text-burnt-ochre xs:mt-5 md:mt-6"><span ref={wesalRef}>PRO</span><span ref={builtRef}>JECTS</span></h2>
      </header>
      <div ref={trackRef} className={`relative flex min-h-svh flex-col ${desktopLayout ? "lg:h-0 lg:min-h-0 lg:w-max lg:flex-1 lg:flex-row lg:rtl:flex-row-reverse lg:will-change-transform" : ""}`}>
        {projects.map((project, index) => <div key={project.id} data-project-panel data-project-index={index} ref={(element) => { if (element) posterRefs.current[index] = element }} className={`relative z-10 w-full shrink-0 px-4 py-8 xs:px-6 md:px-8 ${desktopLayout ? "lg:h-full lg:w-[clamp(46rem,88vw,102rem)] lg:px-[clamp(2rem,5vw,6rem)] lg:py-[clamp(1.5rem,4svh,3rem)]" : ""}`}>
          <ProjectShowcaseCard project={project} number={String(index + 1).padStart(3, "0")} active={activeProject === index} onFocusCapture={revealFocusedProject} onOpenScreenshot={(selected, screenshotIndex) => setOpenImage({ project: selected, screenshotIndex, restoreScrollY: window.scrollY })} />
        </div>)}
      </div>
      {openImage && <ProjectLightbox project={openImage.project} screenshotIndex={openImage.screenshotIndex} onClose={handleCloseLightbox} onNavigate={handleNavigateLightbox} restoreScrollY={openImage.restoreScrollY} />}
    </div>
  </section>
}
export default ProjectsSection
