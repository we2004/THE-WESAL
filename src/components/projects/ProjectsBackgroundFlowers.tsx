import { useEffect, useState, type RefObject } from "react"

type ProjectsBackgroundFlowersProps = {
  containerRef: RefObject<HTMLDivElement | null>
  sectionRef: RefObject<HTMLElement | null>
  desktopEnabled: boolean
}
type Mark = { x: number; y: number; size: number; angle: number; color: number }
type Layout = { width: number; height: number; flowers: Mark[] }

const flowerPaths = [
  "M200 204 C173 188 128 173 113 143 C98 113 123 83 153 104 C176 120 191 166 200 204 C205 170 219 120 251 101 C282 83 306 111 285 141 C269 164 226 185 200 204 C232 201 282 201 305 225 C329 251 309 280 280 266 C250 252 221 222 200 204 C193 236 176 282 148 299 C119 316 91 290 108 263 C123 239 169 214 200 204",
  "M198 202 C178 176 145 139 153 111 C160 82 196 84 207 111 C216 134 205 174 198 202 C222 177 253 143 281 149 C312 155 315 190 287 202 C262 213 222 205 198 202 C226 217 265 238 267 269 C269 299 234 313 218 284 C204 259 203 224 198 202 C177 227 148 260 119 255 C89 249 83 213 111 201 C136 190 174 199 198 202",
  "M200 198 C180 171 151 133 166 106 C181 79 214 91 215 120 C216 144 202 175 200 198 C223 178 263 150 289 165 C315 180 306 214 277 216 C251 218 220 201 200 198 C224 223 249 263 231 288 C213 313 180 297 184 269 C187 243 202 215 200 198 C171 211 128 224 106 203 C84 182 101 150 129 160 C153 168 178 195 200 198"
] as const
const colors = ["var(--color-burnt-ochre)", "var(--color-dusty-blue)"]

// Positions are viewport-relative and independent of project content or scroll progress.
const desktopFlowers = [
  [.69, .12, 158, -16, 0], [.9, .23, 126, 21, 1], [.79, .42, 190, 11, 0],
  [.055, .53, 124, -24, 1], [.95, .61, 136, 16, 0], [.14, .9, 218, -12, 0],
  [.33, .86, 176, 19, 1], [.52, .92, 152, -7, 0], [.72, .87, 196, 13, 1], [.95, .91, 126, -20, 0],
  [.58, .1, 112, 24, 1], [.86, .56, 116, -19, 1], [.42, .72, 132, 8, 0], [.07, .82, 114, 17, 1]
] as const
const mobileFlowers = [[.07, .31, 64, -18, 0], [.94, .48, 58, 20, 1], [.08, .72, 68, 13, 1], [.93, .91, 60, -12, 0], [.91, .27, 48, 8, 0], [.06, .88, 50, -21, 1]] as const

function marksFrom(source: readonly (readonly [number, number, number, number, number])[], width: number, height: number, rtl: boolean): Mark[] {
  return source.map(([x, y, size, angle, color]) => ({ x: (rtl ? 1 - x : x) * width, y: y * height, size, angle: rtl ? -angle : angle, color }))
}

function Flower({ index, mark, opacity }: { index: number; mark: Mark; opacity: number }) {
  const scale = mark.size / 400
  return <g transform={`translate(${mark.x - mark.size / 2} ${mark.y - mark.size / 2}) rotate(${mark.angle} 200 200) scale(${scale})`} fill="none" stroke={colors[mark.color]} strokeOpacity={opacity} strokeWidth="1.45" strokeLinecap="round" strokeLinejoin="round" vectorEffect="non-scaling-stroke">
    <path d={flowerPaths[index % flowerPaths.length]} />
    {index % 2 === 0 && <path d="M200 204 C195 240 201 267 194 302 C191 317 184 328 174 338 M194 285 C174 270 158 269 151 282 C159 295 176 296 194 285" />}
  </g>
}

function ProjectsBackgroundFlowers({ containerRef, sectionRef, desktopEnabled }: ProjectsBackgroundFlowersProps) {
  const [layout, setLayout] = useState<Layout | null>(null)
  const [sectionVisible, setSectionVisible] = useState(false)

  useEffect(() => {
    const container = containerRef.current
    if (!container) return
    const desktopMedia = window.matchMedia("(min-width: 64rem)")
    const rebuild = () => {
      const desktop = desktopEnabled && desktopMedia.matches
      const width = Math.max(container.clientWidth, 1)
      const height = Math.max(window.innerHeight, 1)
      const rtl = getComputedStyle(container).direction === "rtl"
      setLayout({
        width,
        height,
        flowers: marksFrom(desktop ? desktopFlowers : mobileFlowers, width, height, rtl)
      })
    }
    const observer = new ResizeObserver(rebuild)
    observer.observe(container)
    window.addEventListener("resize", rebuild)
    desktopMedia.addEventListener("change", rebuild)
    rebuild()
    return () => {
      observer.disconnect()
      window.removeEventListener("resize", rebuild)
      desktopMedia.removeEventListener("change", rebuild)
    }
  }, [containerRef, desktopEnabled])

  useEffect(() => {
    const section = sectionRef.current
    if (!section) return
    const desktopMedia = window.matchMedia("(min-width: 64rem)")
    let observer: IntersectionObserver | null = null
    const updateObserver = () => {
      if (desktopEnabled && desktopMedia.matches) {
        observer?.disconnect()
        observer = null
        setSectionVisible(false)
        return
      }
      if (observer) return
      observer = new IntersectionObserver(([entry]) => setSectionVisible(entry?.isIntersecting ?? false))
      observer.observe(section)
    }
    updateObserver()
    desktopMedia.addEventListener("change", updateObserver)
    return () => {
      desktopMedia.removeEventListener("change", updateObserver)
      observer?.disconnect()
    }
  }, [desktopEnabled, sectionRef])

  if (!layout) return null
  const desktop = desktopEnabled && window.matchMedia("(min-width: 64rem)").matches
  if (!desktop && !sectionVisible) return null
  return <div aria-hidden="true" className={`pointer-events-none overflow-hidden ${desktop ? "absolute inset-0 z-0" : "fixed inset-0 z-0 h-svh w-screen"}`}>
    <svg focusable="false" className="absolute inset-0 h-full w-full" width={layout.width} height={layout.height} viewBox={`0 0 ${layout.width} ${layout.height}`} preserveAspectRatio="none">
      <g>{layout.flowers.map((mark, index) => <Flower key={`flower-${index}`} index={index} mark={mark} opacity={desktop ? .3 : .18} />)}</g>
    </svg>
  </div>
}

export default ProjectsBackgroundFlowers
