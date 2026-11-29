import type { RefObject } from "react"

type ProjectsButterfliesProps = {
  bottomPathRef: RefObject<SVGPathElement | null>
  topPathRef: RefObject<SVGPathElement | null>
}

function ProjectsButterflies({
  bottomPathRef,
  topPathRef
}: ProjectsButterfliesProps) {
  return (
    <>
      <svg
        aria-hidden="true"
        className="pointer-events-none absolute end-0 top-0 z-0 h-auto w-[clamp(12rem,34vw,32rem)] max-w-[45vw]"
        focusable="false"
        viewBox="0 0 400 160"
      >
        <path
          ref={topPathRef}
          d="M280 83 C276 69 264 57 262 45 C260 31 269 27 276 35 C282 43 282 60 280 72 C283 59 290 43 300 37 C311 30 318 37 311 48 C304 60 290 72 280 83 C278 96 278 108 280 121 C282 108 282 96 280 83 C260 79 245 66 230 51 C214 35 196 27 184 37 C171 48 179 66 196 78 C211 88 231 96 249 94 C233 102 221 116 222 129 C223 142 237 146 249 137 C264 126 273 107 280 94 C287 108 296 127 311 137 C323 145 337 139 337 126 C337 112 324 100 309 94 C327 96 350 90 367 77 C385 63 389 46 376 37 C362 27 343 37 327 51 C310 66 292 79 280 83 C311 82 342 72 369 58 C382 51 392 43 400 36"
          fill="none"
          stroke="var(--color-warm-ivory)"
          strokeLinecap="round"
          strokeLinejoin="round"
          strokeWidth="2.5"
        />
      </svg>

      <svg
        aria-hidden="true"
        className="pointer-events-none absolute bottom-0 start-0 z-0 h-auto w-[clamp(11rem,27vw,24rem)] max-w-[38vw]"
        focusable="false"
        viewBox="0 0 400 160"
      >
        <path
          ref={bottomPathRef}
          d="M0 145 C37 123 72 101 101 88 C110 84 117 83 120 83 C117 69 106 57 104 45 C102 31 111 27 118 35 C124 43 123 60 120 72 C124 59 131 43 141 37 C151 30 158 37 151 48 C144 60 130 72 120 83 C118 96 118 108 120 121 C122 108 122 96 120 83 C104 79 92 67 78 52 C64 36 45 27 32 37 C20 47 28 63 44 75 C59 87 80 93 98 92 C85 98 71 111 70 124 C69 137 82 142 93 134 C107 125 115 107 120 94 C125 108 134 126 147 134 C159 142 171 135 168 122 C165 109 151 98 138 92 C155 94 178 88 194 75 C210 62 215 47 203 39 C190 29 171 38 156 52 C141 67 129 79 120 83 C159 82 195 71 230 58 C285 38 338 24 392 28"
          fill="none"
          stroke="var(--color-warm-ivory)"
          strokeLinecap="round"
          strokeLinejoin="round"
          strokeWidth="2.5"
          transform="rotate(-4 200 80)"
        />
      </svg>
    </>
  )
}

export default ProjectsButterflies
