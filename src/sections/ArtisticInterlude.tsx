import { useRef } from "react"
import GrainOverlay from "../components/GrainOverlay"
import useArtisticInterludeAnimation from "../hooks/useArtisticInterludeAnimation"

const flowerPaths = [
  {
    transform: "translate(495 900) scale(0.53)",
    d: "M0 0 C-9 -36 13 -77 7 -110 C-15 -112 -47 -140 -36 -151 C-23 -166 1 -133 7 -110 C-1 -137 4 -174 19 -170 C39 -165 28 -133 7 -110 C31 -137 58 -133 55 -118 C52 -104 25 -106 7 -110"
  },
  {
    transform: "translate(580 900) scale(0.46)",
    d: "M0 0 C13 -38 -13 -72 -7 -105 C-40 -102 -52 -126 -34 -132 C-19 -136 -10 -119 -7 -105 C-20 -135 -10 -157 5 -151 C20 -143 7 -118 -7 -105 C11 -126 41 -126 40 -111 C39 -98 11 -99 -7 -105"
  },
  {
    transform: "translate(661 900) scale(0.89)",
    d: "M0 0 C-12 -30 -16 -54 -7 -76 C-31 -80 -48 -64 -7 -76 C-1 -103 38 -120 28 -165 C-9 -151 -54 -175 -33 -192 C-18 -204 9 -184 28 -165 C8 -199 17 -235 35 -230 C57 -223 45 -187 28 -165 C56 -191 90 -187 85 -172 C80 -155 48 -156 28 -165"
  },
  {
    transform: "translate(770 900) scale(0.64)",
    d: "M0 0 C8 -51 31 -79 11 -133 C-13 -131 -42 -142 -34 -154 C-25 -168 -1 -151 11 -133 C0 -156 12 -181 25 -173 C39 -163 24 -145 11 -133 C30 -151 57 -150 55 -137 C53 -125 25 -126 11 -133"
  },
  {
    transform: "translate(863 900) scale(0.86)",
    d: "M0 0 C12 -33 -2 -61 -8 -83 C-37 -109 -63 -98 -8 -83 C-22 -125 -39 -147 -23 -185 C-50 -175 -82 -197 -68 -213 C-53 -225 -35 -199 -23 -185 C-38 -216 -22 -244 -7 -233 C7 -221 -6 -199 -23 -185 C-2 -210 29 -213 34 -198 C39 -185 0 -179 -23 -185"
  },
  {
    transform: "translate(984 900) scale(1.03)",
    d: "M0 0 C-5 -31 -8 -58 -10 -85 C13 -112 42 -120 37 -109 C30 -86 7 -78 -10 -85 C-36 -130 -31 -167 -12 -219 C-48 -221 -73 -242 -60 -252 C-45 -262 -25 -242 -12 -219 C-22 -252 -12 -286 7 -281 C25 -276 10 -237 -12 -219 C13 -229 48 -223 48 -209 C46 -192 11 -205 -12 -219"
  },
  {
    transform: "translate(1060 900) scale(0.67)",
    d: "M0 0 C-18 -49 -11 -91 14 -136 C25 -158 28 -176 21 -193 C-8 -184 -36 -197 -25 -208 C-11 -218 9 -204 21 -193 C9 -222 21 -246 36 -235 C49 -225 34 -204 21 -193 C42 -210 66 -206 63 -194 C60 -182 37 -185 21 -193"
  },
  {
    transform: "translate(1155 900) scale(0.91)",
    d: "M0 0 C-14 -32 -17 -63 -10 -89 C-38 -107 -40 -134 -10 -89 C8 -145 30 -183 14 -226 C-14 -219 -41 -234 -32 -245 C-22 -256 4 -243 14 -226 C1 -256 13 -285 30 -276 C47 -268 28 -242 14 -226 C39 -246 66 -241 62 -229 C57 -215 30 -219 14 -226"
  },
  {
    transform: "translate(1250 900) scale(1.04)",
    d: "M0 0 C12 -31 16 -65 10 -98 C32 -126 67 -142 65 -127 C62 -103 33 -90 10 -98 C19 -164 -14 -216 -11 -286 C-42 -280 -75 -301 -61 -313 C-46 -326 -25 -301 -11 -286 C-25 -317 -9 -350 9 -342 C26 -332 7 -300 -11 -286 C20 -307 55 -306 56 -291 C54 -275 11 -277 -11 -286"
  },
  {
    transform: "translate(1350 900) scale(0.96)",
    d: "M0 0 C-19 -57 29 -126 16 -194 C-14 -186 -55 -199 -46 -213 C-37 -228 -4 -215 16 -194 C0 -223 7 -255 25 -249 C44 -243 32 -214 16 -194 C37 -218 72 -226 76 -210 C79 -195 40 -188 16 -194"
  },
  {
    transform: "translate(1450 900) scale(1.12)",
    d: "M0 0 C12 -45 3 -98 -12 -145 C-47 -155 -67 -189 -12 -145 C-28 -202 -28 -238 -13 -272 C9 -307 65 -329 60 -310 C49 -282 14 -268 -13 -272 C-2 -319 17 -345 39 -372 C-9 -377 -56 -406 -39 -420 C-21 -438 15 -410 39 -372 C19 -412 38 -459 64 -449 C92 -435 65 -394 39 -372 C75 -397 113 -391 114 -374 C113 -356 73 -360 39 -372"
  },
  {
    transform: "translate(1550 900) scale(0.75)",
    d: "M0 0 C-5 -41 1 -65 13 -91 C36 -122 59 -129 55 -117 C48 -96 30 -89 13 -91 C36 -143 44 -180 31 -220 C4 -215 -25 -235 -13 -247 C0 -261 22 -239 31 -220 C18 -247 31 -278 46 -267 C62 -258 45 -233 31 -220 C51 -242 81 -238 79 -224 C76 -211 48 -212 31 -220"
  }
]

function ArtisticInterlude() {
  const sectionRef = useRef<HTMLElement>(null)
  const wordRefs = useRef<HTMLSpanElement[]>([])
  const flowerRefs = useRef<SVGPathElement[]>([])

  useArtisticInterludeAnimation({
    sectionRef,
    wordRefs,
    flowerRefs
  })

  const words = [
    ["like", "flowers"],
    ["in", "the", "breeze"],
    ["I", "sway"]
  ]

  return (
    <section
      ref={sectionRef}
      className="relative isolate h-svh overflow-hidden bg-deep-slate text-warm-ivory"
      aria-label="Artistic interlude"
    >
      <GrainOverlay />

      <div
        dir="ltr"
        className="absolute inset-x-0 top-[18%] z-10 px-5 font-sans text-[clamp(3.25rem,6vw,8.5rem)] font-light leading-[0.92] tracking-[-0.055em] text-warm-ivory xs:px-6 md:top-[20%] md:px-8 lg:px-[clamp(2.5rem,6vw,7.5rem)]"
        aria-label="like flowers in the breeze I sway"
      >
        {words.map((line, lineIndex) => (
          <p
            key={lineIndex}
            className="m-0 whitespace-nowrap"
          >
            {line.map((word, wordIndex) => (
              <span
                key={`${lineIndex}-${word}`}
                ref={(element) => {
                  if (!element) return
                  const index =
                    words
                      .slice(0, lineIndex)
                      .reduce((total, current) => total + current.length, 0) +
                    wordIndex
                  wordRefs.current[index] = element
                }}
              >
                {word}
                {wordIndex < line.length - 1 ? "\u00a0" : ""}
              </span>
            ))}
          </p>
        ))}
      </div>

      <svg
        aria-hidden="true"
        data-artistic-flowers
        className="pointer-events-none absolute end-0 bottom-0 z-0 h-[55svh] w-[70vw]"
        focusable="false"
        preserveAspectRatio="xMidYMax meet"
        viewBox="450 410 1170 490"
      >
        {flowerPaths.map((flower, index) => (
          <path
            key={index}
            ref={(element) => {
              if (element) flowerRefs.current[index] = element
            }}
            d={flower.d}
            transform={flower.transform}
            fill="none"
            stroke="var(--color-warm-ivory)"
            strokeLinecap="round"
            strokeLinejoin="round"
            strokeWidth="2.4"
            vectorEffect="non-scaling-stroke"
          />
        ))}
      </svg>
    </section>
  )
}

export default ArtisticInterlude
