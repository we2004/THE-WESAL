import { useLayoutEffect, useRef, useState, type PointerEvent as ReactPointerEvent, type FocusEvent as ReactFocusEvent } from "react"
import { createPortal } from "react-dom"
import type { Project } from "../../types/projects"

type Props = { project: Project; number: string; active: boolean; onOpenScreenshot: (project: Project, screenshotIndex: number) => void; onFocusCapture: (event: ReactFocusEvent<HTMLElement>) => void }
type CursorPosition = { x: number; y: number }

function ProjectShowcaseCard({ project, number, active, onOpenScreenshot, onFocusCapture }: Props) {
  const [expanded, setExpanded] = useState(false)
  const [cursorPosition, setCursorPosition] = useState<CursorPosition | null>(null)
  const cursorRef = useRef<HTMLSpanElement>(null)
  const learnRef = useRef<HTMLButtonElement>(null)
  const detailsRef = useRef<HTMLParagraphElement>(null)
  const screenshot = project.screenshots[0]

  useLayoutEffect(() => {
    const label = cursorRef.current
    if (!cursorPosition || !label) return
    label.style.transform = `translate3d(${cursorPosition.x}px, ${cursorPosition.y}px, 0) translate(-50%, -50%)`
  }, [cursorPosition])

  const toggleDetails = (next: boolean) => {
    setExpanded(next)
    requestAnimationFrame(() => (next ? detailsRef.current : learnRef.current)?.focus({ preventScroll: true }))
  }
  const cursorLabel = project.screenshots.length > 1 ? `VIEW MORE (${project.screenshots.length})` : "VIEW IMAGE"
  const pointerMove = (event: ReactPointerEvent<HTMLButtonElement>) => {
    if (event.pointerType === "mouse") setCursorPosition({ x: event.clientX, y: event.clientY })
  }

  return <article aria-labelledby={`project-title-${project.id}`} onFocusCapture={onFocusCapture} className="grid min-h-0 grid-cols-1 items-start gap-8 lg:h-full lg:grid-cols-2 lg:items-start lg:gap-[clamp(2rem,5vw,6rem)]">
    <div data-project-fade className="order-2 min-w-0 lg:order-1 lg:flex lg:max-h-full lg:flex-col">
      <h3 id={`project-title-${project.id}`} className={`m-0 max-w-[14ch] font-display leading-[0.92] tracking-[-0.055em] outline-none transition-[font-size] duration-500 motion-reduce:transition-none ${expanded ? "text-[clamp(1.8rem,2.8vw,3.2rem)]" : "text-[clamp(2.35rem,4vw,4.5rem)]"}`}>{project.title}</h3>
      <div className={`grid transition-[grid-template-rows,opacity,margin] duration-500 motion-reduce:transition-none ${expanded ? "mt-0 grid-rows-[0fr] opacity-0" : "mt-5 grid-rows-[1fr] opacity-100"}`} aria-hidden={expanded}>
        <p className="m-0 max-w-[39rem] overflow-hidden text-[clamp(0.95rem,1.2vw,1.12rem)] leading-relaxed text-deep-slate/75">{project.mainDescription}</p>
      </div>
      <div className={`grid transition-[grid-template-rows,opacity,margin] duration-500 motion-reduce:transition-none ${expanded ? "mt-5 grid-rows-[1fr] opacity-100" : "mt-0 grid-rows-[0fr] opacity-0"}`} aria-hidden={!expanded}>
        <div className="min-h-0 overflow-hidden pe-2">
          <p ref={detailsRef} tabIndex={expanded ? 0 : -1} className="m-0 max-w-[42rem] text-[clamp(0.95rem,1.15vw,1.1rem)] leading-[1.7] text-deep-slate/80">{project.secondDescription}</p>
        </div>
      </div>
      {expanded ? <button type="button" onClick={() => toggleDetails(false)} className="mt-4 min-h-11 self-start font-semibold uppercase tracking-wide underline underline-offset-4">Back</button> : <button ref={learnRef} type="button" onClick={() => toggleDetails(true)} className="mt-5 min-h-11 self-start border-b border-deep-slate pb-1 text-sm font-semibold uppercase tracking-[0.12em]">Learn more</button>}
    </div>
    <div data-project-fade className="order-1 flex min-w-0 flex-col lg:order-2">
      <div className="bg-earth-shadow p-5 text-warm-ivory xs:p-6 md:p-8 xl:p-10">
        <p className="mb-3 text-xs font-semibold tracking-[0.16em] text-warm-ivory/75">{number} <span className="mx-2">/</span> {project.category}</p>
        {screenshot && <div className="relative flex justify-start">
          <button type="button" className={`block max-w-full overflow-hidden p-0 text-start ${cursorPosition ? "cursor-none" : "cursor-pointer"}`} aria-label={`Open ${project.title} screenshot gallery`} onClick={() => { setCursorPosition(null); onOpenScreenshot(project, 0) }} onPointerEnter={pointerMove} onPointerMove={pointerMove} onPointerLeave={() => setCursorPosition(null)}>
          <img className="block h-auto max-h-[min(48svh,32rem)] w-auto max-w-full object-contain lg:max-h-[min(38svh,32rem)]" src={screenshot.src} alt={screenshot.altText} loading="lazy" decoding="async" />
          </button>
        </div>}
        <p className="mb-0 mt-3 text-xs leading-relaxed tracking-wide text-warm-ivory/85">{project.technologies.join(" / ")}</p>
      </div>
      {(project.githubUrl || project.liveDemoUrl) && <nav data-project-fade className="flex flex-wrap gap-x-6 gap-y-1 pt-2" aria-label={`${project.title} links`}>
        {project.githubUrl && <a className="min-h-11 inline-flex items-center font-semibold underline underline-offset-4" href={project.githubUrl} target="_blank" rel="noopener noreferrer">Repository</a>}
        {project.liveDemoUrl && <a className="min-h-11 inline-flex items-center font-semibold underline underline-offset-4" href={project.liveDemoUrl} target="_blank" rel="noopener noreferrer">Live demo</a>}
      </nav>}
    </div>
    {cursorPosition && createPortal(<span ref={cursorRef} className="pointer-events-none fixed start-0 top-0 z-[110] bg-deep-slate px-3 py-2 text-xs font-medium tracking-[0.12em] text-warm-ivory" aria-hidden="true">{cursorLabel}</span>, document.body)}
    <span className="sr-only" aria-live="polite">{active ? `${project.title} project` : ""}</span>
  </article>
}

export default ProjectShowcaseCard
