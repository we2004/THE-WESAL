import { useId } from "react"

const overlayClass =
  "pointer-events-none absolute inset-0 z-0 h-full w-full mix-blend-soft-light"

function GrainOverlay() {
  const patternId = `section-grain-${useId()}`
  const filterId = `${patternId}-noise`
  const tileSize = 240

  return (
    <svg
      aria-hidden="true"
      className={overlayClass}
      focusable="false"
      style={{ opacity: 0.45 }}
    >
      <defs>
        <filter
          id={filterId}
          filterUnits="userSpaceOnUse"
          x="0"
          y="0"
          width={tileSize}
          height={tileSize}
          colorInterpolationFilters="sRGB"
        >
          <feTurbulence
            type="fractalNoise"
            baseFrequency={1.1}
            numOctaves={3}
            stitchTiles="stitch"
          />
          <feColorMatrix type="saturate" values="0" />
        </filter>
        {/* With no viewBox, the pattern repeats in CSS pixels. */}
        <pattern
          id={patternId}
          patternUnits="userSpaceOnUse"
          width={tileSize}
          height={tileSize}
        >
          <rect
            width={tileSize}
            height={tileSize}
            filter={`url(#${filterId})`}
          />
        </pattern>
      </defs>
      <rect width="100%" height="100%" fill={`url(#${patternId})`} />
    </svg>
  )
}

export function SkillTileGrainOverlay() {
  const filterId = `grain-${useId().replace(/:/g, "")}`

  return (
    <svg
      aria-hidden="true"
      className={overlayClass}
      focusable="false"
      preserveAspectRatio="none"
      style={{ opacity: 0.18 }}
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
          baseFrequency={0.75}
          numOctaves={3}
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
