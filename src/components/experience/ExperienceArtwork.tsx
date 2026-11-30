const flowers = [
  {
    transform: "translate(84 184) scale(.64)",
    d: "M0 0 C-12 -30 -16 -54 -7 -76 C-31 -80 -48 -64 -7 -76 C-1 -103 38 -120 28 -165 C-9 -151 -54 -175 -33 -192 C-18 -204 9 -184 28 -165 C8 -199 17 -235 35 -230 C57 -223 45 -187 28 -165 C56 -191 90 -187 85 -172 C80 -155 48 -156 28 -165"
  },
  {
    transform: "translate(166 192) scale(.5)",
    d: "M0 0 C12 -33 -2 -61 -8 -83 C-37 -109 -63 -98 -8 -83 C-22 -125 -39 -147 -23 -185 C-50 -175 -82 -197 -68 -213 C-53 -225 -35 -199 -23 -185 C-38 -216 -22 -244 -7 -233 C7 -221 -6 -199 -23 -185 C-2 -210 29 -213 34 -198 C39 -185 0 -179 -23 -185"
  },
  {
    transform: "translate(225 182) scale(.4)",
    d: "M0 0 C-18 -49 -11 -91 14 -136 C25 -158 28 -176 21 -193 C-8 -184 -36 -197 -25 -208 C-11 -218 9 -204 21 -193 C9 -222 21 -246 36 -235 C49 -225 34 -204 21 -193 C42 -210 66 -206 63 -194 C60 -182 37 -185 21 -193"
  }
]

const butterflyPath =
  "M0 0 C-3 -8 -6 -9 -9 -11 M0 0 C1 -7 4 -10 7 -11 M0 0 C-5 -15 -23 -22 -25 -10 C-26 -3 -16 6 -3 6 C-17 4 -21 19 -11 19 C-4 19 0 10 0 0 C4 -14 21 -21 25 -10 C29 -1 17 5 3 6 C15 5 22 15 14 19 C7 22 3 12 0 0 C-2 5 -2 11 1 16"

function ExperienceArtwork() {
  return (
    <svg
      aria-hidden="true"
      focusable="false"
      viewBox="0 0 365 210"
      className="pointer-events-none mx-auto w-full max-w-[25rem] self-end md:col-start-1 md:row-start-2"
      fill="none"
      strokeLinecap="round"
      strokeLinejoin="round"
    >
      <g
        className="stroke-burnt-ochre"
        strokeWidth="2"
      >
        {flowers.map(({ d, transform }) => (
          <path
            key={transform}
            data-experience-flower
            d={d}
            transform={transform}
            vectorEffect="non-scaling-stroke"
          />
        ))}
      </g>
      <g
        className="stroke-deep-slate"
        strokeWidth="1.45"
      >
        <path
          data-experience-butterfly
          d={butterflyPath}
          transform="translate(239 61) rotate(-21) scale(.86)"
          vectorEffect="non-scaling-stroke"
        />
        <path
          data-experience-butterfly
          d={butterflyPath}
          transform="translate(305 40) rotate(28) scale(.56)"
          vectorEffect="non-scaling-stroke"
        />
      </g>
    </svg>
  )
}

export default ExperienceArtwork
