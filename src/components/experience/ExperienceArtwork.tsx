const butterflyPath =
  "M0 0 C-7 -15 -23 -22 -25 -10 C-27 0 -15 5 0 0 C-16 4 -17 19 -8 17 C-2 16 0 6 0 0 C6 -16 21 -23 25 -13 C29 -3 16 4 0 0 C14 1 23 13 14 16 C7 19 2 8 0 0"

function ExperienceArtwork() {
  return (
    <svg
      aria-hidden="true"
      focusable="false"
      viewBox="0 0 620 215"
      preserveAspectRatio="none"
      className="pointer-events-none relative mt-auto h-[clamp(9rem,38vw,16rem)] w-full pt-4 md:h-[clamp(12rem,34.7vw,46svh)]"
      fill="none"
      strokeWidth="1"
      strokeLinecap="round"
      strokeLinejoin="round"
    >
      <g className="stroke-burnt-ochre">
        <path
          data-experience-line
          d="M-4 169 C58 196 92 156 138 145 C184 132 215 168 255 166 C309 164 329 105 381 104 C409 103 420 119 443 114 C451 113 458 108 464 105 C488 88 495 104 483 121 C467 143 460 153 475 157 C498 162 527 142 554 140 C582 137 601 147 624 163"
        />
        <g data-experience-flower>
          <path d="M73 174 C84 164 87 156 86 146 C84 134 91 124 95 117 C83 106 85 94 93 95 C105 96 98 109 95 117 C105 101 119 100 117 108 C115 116 104 119 95 117 C110 119 111 137 102 132 C96 129 93 122 95 117 C83 124 69 124 71 115 C73 107 88 109 95 117" />
          <path d="M86 158 C82 148 72 140 66 142 C67 148 75 153 83 153" />
          <path d="M86 158 C90 149 96 143 102 144 C100 150 94 154 86 158" />
        </g>
        <g data-experience-flower>
          <path d="M464 105 C478 88 486 73 484 50 C462 46 446 34 449 24 C454 8 475 17 484 50 C476 25 481 7 492 5 C509 2 511 24 484 50 C504 34 523 30 529 40 C539 56 503 63 484 50" />
          <path d="M467 101 C467 78 450 59 438 62 C432 66 445 79 454 84 C463 89 466 95 467 101 C482 91 500 81 509 86 C517 93 495 102 481 100" />
        </g>
        <g data-experience-flower>
          <path d="M498 155 C509 147 524 125 534 115 C528 106 531 99 536 101 C544 104 538 112 534 115 C542 108 550 109 550 114 C550 119 541 120 534 115 C542 120 545 128 540 129 C534 129 532 122 534 115 C523 118 515 113 518 109 C521 105 529 109 534 115" />
          <path d="M510 145 C502 136 499 127 501 124 C508 126 511 134 510 145" />
        </g>
      </g>
      <g data-experience-butterflies className="stroke-deep-slate">
        <path
          d={butterflyPath}
          transform="translate(192 122) rotate(-22) scale(.71)"
          strokeWidth="1.41"
        />
        <path
          d={butterflyPath}
          transform="translate(407 32) rotate(-6) scale(.66)"
          strokeWidth="1.52"
        />
        <path
          d={butterflyPath}
          transform="translate(565 78) rotate(21) scale(.56)"
          strokeWidth="1.79"
        />
      </g>
    </svg>
  )
}

export default ExperienceArtwork
