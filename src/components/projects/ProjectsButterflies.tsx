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
        className="pointer-events-none absolute end-0 top-0 z-0 h-auto w-[min(40vw,10.75rem)] md:w-[min(35vw,40svh,24rem)]"
        focusable="false"
        viewBox="0 0 460 292"
      >
        <path
          ref={topPathRef}
          d="M-2 285 C25 281 43 258 77 241 C103 227 145 211 163 223
             C179 235 156 254 140 251 C122 249 127 231 140 215
             C162 189 205 174 233 170
             C211 174 196 161 171 163 C146 164 130 180 115 179
             C98 179 103 165 87 147 C66 125 47 107 50 80
             C52 55 70 43 97 46 C146 50 203 100 225 141
             C232 154 236 165 233 170
             C258 170 296 182 323 208 C344 229 352 254 336 270
             C312 294 270 270 247 239 C230 217 224 205 231 180
             C236 164 243 151 247 130 C253 102 251 79 233 74
             C251 79 253 102 247 130 C243 151 236 164 231 180
             C225 177 232 164 241 153 C263 120 297 84 335 73
             C356 67 374 69 378 84 C381 96 371 114 359 125
             C331 152 302 144 257 155 C246 158 239 162 233 170
             C239 162 246 158 257 155 C302 144 331 152 359 125
             C364 120 368 115 371 110 C364 116 356 119 351 115
             C341 106 369 95 392 86 C420 74 444 61 462 34"
          fill="none"
          stroke="var(--color-warm-ivory)"
          strokeLinecap="round"
          strokeLinejoin="round"
          strokeWidth="2.35"
        />
      </svg>

      <svg
        aria-hidden="true"
        className="pointer-events-none absolute bottom-0 start-0 z-0 h-auto w-[clamp(6vw,calc((100svh_-_clamp(7rem,20svh,9.5rem)_-_clamp(22rem,72svh,36rem))*1.95),36vw)] md:w-[clamp(9vw,calc((100svh_-_clamp(9.5rem,31svh,16rem)_-_clamp(15rem,55svh,35rem))*1.95),min(26vw,20rem))]"
        focusable="false"
        viewBox="0 0 469 222"
      >
        <path
          ref={bottomPathRef}
          d="M-2 218 C24 201 55 191 88 198 C128 205 167 218 201 191
             C211 182 214 155 235 139 C250 129 221 162 203 169
             C177 180 178 160 164 152 C149 143 118 144 119 126
             C120 111 153 99 177 101 C203 101 228 111 248 125
             C268 137 290 157 312 158 C332 158 339 148 333 135
             C326 122 303 114 285 116 C268 117 256 124 268 126
             C287 128 310 122 325 121
             C310 122 287 128 268 126 C256 124 268 117 285 116
             C310 115 332 103 336 85 C340 70 325 66 326 50
             C326 38 332 12 311 17 C285 22 259 65 250 108
             C244 128 251 153 238 183 C228 206 209 212 204 194
             C199 179 214 153 235 139
             C214 153 199 179 204 194 C209 212 228 206 238 183
             C250 156 247 132 248 123 C251 131 256 144 262 149
             C260 132 250 114 240 101 C229 86 206 60 194 71
             C206 60 229 86 240 101 C235 87 234 62 243 47 C246 42 249 39 251 40
             C249 39 246 42 243 47 C234 62 235 87 240 101
             C250 114 259 124 268 126 C287 128 310 122 325 121
             C364 114 390 85 423 69 C442 60 456 56 471 55"
          fill="none"
          stroke="var(--color-warm-ivory)"
          strokeLinecap="round"
          strokeLinejoin="round"
          strokeWidth="2.2"
        />
      </svg>
    </>
  )
}

export default ProjectsButterflies
