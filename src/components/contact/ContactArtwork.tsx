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
        transform="translate(128 407) scale(.78)"
        vectorEffect="non-scaling-stroke"
        d="M0 0 C12 -45 3 -98 -12 -145 C-47 -155 -67 -189 -12 -145 C-28 -202 -28 -238 -13 -272 C9 -307 65 -329 60 -310 C49 -282 14 -268 -13 -272 C-2 -319 17 -345 39 -372 C-9 -377 -56 -406 -39 -420 C-21 -438 15 -410 39 -372 C19 -412 38 -459 64 -449 C92 -435 65 -394 39 -372 C75 -397 113 -391 114 -374 C113 -356 73 -360 39 -372"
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
