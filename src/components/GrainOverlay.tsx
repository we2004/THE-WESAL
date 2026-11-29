import { useId } from "react"

type GrainOverlayProps = {
  opacity?: number
  baseFrequency?: number
  numOctaves?: number
}

function GrainOverlay({
  opacity = 0.23,
  baseFrequency = 0.75,
  numOctaves = 3
}: GrainOverlayProps) {
  const filterId = `grain-${useId().replace(/:/g, "")}`

  return (
    <svg
      aria-hidden="true"
      className="pointer-events-none absolute inset-0 z-0 h-full w-full mix-blend-soft-light"
      focusable="false"
      preserveAspectRatio="none"
      style={{ opacity }}
      viewBox="0 0 100 100"
    >
      <filter
        id={filterId}
        x="0"
        y="0"
        width="100%"
        height="100%"
      >
        <feTurbulence
          type="fractalNoise"
          baseFrequency={baseFrequency}
          numOctaves={numOctaves}
          stitchTiles="stitch"
        />
        <feColorMatrix
          type="saturate"
          values="0"
        />
      </filter>
      <rect
        width="100%"
        height="100%"
        filter={`url(#${filterId})`}
      />
    </svg>
  )
}

export default GrainOverlay
