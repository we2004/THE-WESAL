const flowers = [
  {
    transform: "translate(20 208) scale(.3)",
    d: "M0 0 C-9 -36 13 -77 7 -110 C-15 -112 -47 -140 -36 -151 C-23 -166 1 -133 7 -110 C-1 -137 4 -174 19 -170 C39 -165 28 -133 7 -110 C31 -137 58 -133 55 -118 C52 -104 25 -106 7 -110"
  },
  {
    transform: "translate(70 208) scale(.38)",
    d: "M0 0 C13 -38 -13 -72 -7 -105 C-40 -102 -52 -126 -34 -132 C-19 -136 -10 -119 -7 -105 C-20 -135 -10 -157 5 -151 C20 -143 7 -118 -7 -105 C11 -126 41 -126 40 -111 C39 -98 11 -99 -7 -105"
  },
  {
    transform: "translate(128 208) scale(.34)",
    d: "M0 0 C8 -51 31 -79 11 -133 C-13 -131 -42 -142 -34 -154 C-25 -168 -1 -151 11 -133 C0 -156 12 -181 25 -173 C39 -163 24 -145 11 -133 C30 -151 57 -150 55 -137 C53 -125 25 -126 11 -133"
  },
  {
    transform: "translate(186 208) scale(.4)",
    d: "M0 0 C-18 -49 -11 -91 14 -136 C25 -158 28 -176 21 -193 C-8 -184 -36 -197 -25 -208 C-11 -218 9 -204 21 -193 C9 -222 21 -246 36 -235 C49 -225 34 -204 21 -193 C42 -210 66 -206 63 -194 C60 -182 37 -185 21 -193"
  },
  {
    transform: "translate(250 208) scale(.4)",
    d: "M0 0 C12 -31 16 -65 10 -98 C32 -126 67 -142 65 -127 C62 -103 33 -90 10 -98 C19 -164 -14 -216 -11 -286 C-42 -280 -75 -301 -61 -313 C-46 -326 -25 -301 -11 -286 C-25 -317 -9 -350 9 -342 C26 -332 7 -300 -11 -286 C20 -307 55 -306 56 -291 C54 -275 11 -277 -11 -286"
  },
  {
    transform: "translate(310 208) scale(.38)",
    d: "M0 0 C12 -45 3 -98 -12 -145 C-47 -155 -67 -189 -12 -145 C-28 -202 -28 -238 -13 -272 C9 -307 65 -329 60 -310 C49 -282 14 -268 -13 -272 C-2 -319 17 -345 39 -372 C-9 -377 -56 -406 -39 -420 C-21 -438 15 -410 39 -372 C19 -412 38 -459 64 -449 C92 -435 65 -394 39 -372 C75 -397 113 -391 114 -374 C113 -356 73 -360 39 -372"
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
      className="pointer-events-none w-full max-w-[25rem] self-end justify-self-start md:col-start-1 md:row-start-2"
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
            key={d}
            data-experience-flower
            d={d}
            transform={transform}
            vectorEffect="non-scaling-stroke"
          />
        ))}
      </g>
      <g
        className="stroke-deep-slate"
        strokeWidth="1.1"
      >
        <path
          data-experience-butterfly
          d={butterflyPath}
          transform="translate(122 45) rotate(-21) scale(.44)"
          vectorEffect="non-scaling-stroke"
        />
        <path
          data-experience-butterfly
          d={butterflyPath}
          transform="translate(298 96) rotate(28) scale(.32)"
          vectorEffect="non-scaling-stroke"
        />
      </g>
    </svg>
  )
}

export default ExperienceArtwork
