const butterfly =
  "M0 0 C-1 -6 -4 -10 -8 -11 M0 0 C2 -6 6 -9 9 -9 M0 0 C-8 -12 -24 -17 -26 -8 C-28 0 -13 7 -3 5 C-15 7 -18 20 -9 19 C-2 18 2 7 0 0 C3 -14 16 -23 23 -17 C31 -9 18 3 4 5 C16 1 24 11 17 17 C10 22 3 12 0 0"
const butterflies = [
  "translate(44 66) rotate(-24) scale(1.06)",
  "translate(252 165) rotate(26) scale(.85)",
  "translate(63 216) rotate(-12) scale(.64)"
]

function ContactArtwork() {
  return (
    <svg
      aria-hidden="true"
      focusable="false"
      viewBox="0 0 286 420"
      fill="none"
      strokeLinecap="round"
      strokeLinejoin="round"
      className="pointer-events-none mx-auto block w-full max-w-[13rem] md:max-w-none md:max-h-[70svh]"
    >
      <path
        data-contact-flower
        className="stroke-warm-ivory"
        strokeWidth="1.65"
        vectorEffect="non-scaling-stroke"
        d="M174 407 C147 373 155 345 171 318 C150 298 112 276 105 245 C101 230 103 227 112 229 C144 234 166 275 171 318 C183 284 196 253 231 243 C243 239 239 254 229 269 C212 293 186 304 171 318 C180 287 179 264 169 234 C158 200 141 151 153 119 C135 133 99 129 112 100 C116 93 119 91 121 89 C92 77 97 47 130 49 C118 15 149 2 169 22 C173 26 176 29 178 33 C198 9 231 17 222 56 C256 57 260 87 227 100 C241 129 196 154 153 119 C176 123 197 108 186 91 C180 82 170 74 160 81 C151 68 135 72 140 90 C145 103 163 110 176 105"
      />
      <g
        className="stroke-warm-earth"
        strokeWidth="1.05"
      >
        {butterflies.map((transform) => (
          <path
            key={transform}
            data-contact-butterfly
            d={butterfly}
            transform={transform}
            vectorEffect="non-scaling-stroke"
          />
        ))}
      </g>
    </svg>
  )
}

export default ContactArtwork
