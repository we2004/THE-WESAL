const flowerPaths = [
  "M20 210 C19 187 32 175 28 158 C18 153 13 142 14 133 C21 135 26 139 28 145 C29 137 34 130 41 126 C45 143 39 154 28 158",
  "M56 210 C43 174 63 145 59 116 C45 107 36 105 40 114 C44 125 54 125 59 116 C57 94 67 79 71 59 C52 57 40 45 40 28 C47 38 58 25 68 33 C79 24 88 41 103 32 C101 48 87 59 71 59",
  "M99 210 C104 182 91 163 100 144 C107 128 122 125 127 138 C129 145 127 149 134 154 C128 155 126 162 120 159 C114 161 111 155 105 157 C111 151 108 143 111 137",
  "M150 210 C162 182 145 160 151 137 C167 127 181 129 175 136 C168 144 158 145 151 137 C155 116 147 102 151 79 C145 78 142 73 144 68 C146 62 153 61 158 65 C163 70 159 78 151 79 C138 91 131 85 144 75 C126 79 123 68 143 68 C128 56 137 49 146 64 C143 46 154 46 153 63 C164 48 174 56 158 66 C177 61 179 72 160 72 C174 83 166 90 157 77",
  "M200 210 C192 193 204 185 202 170 C201 161 194 155 196 147 C196 139 200 133 207 130 C212 138 215 148 211 156 C209 162 205 165 202 170",
  "M244 210 C230 186 237 159 245 140 C230 130 223 130 225 137 C227 147 238 150 245 140 C257 114 251 91 247 78 C231 81 215 74 214 64 C224 68 235 63 244 72 C236 59 239 46 245 39 C254 48 256 65 249 74 C259 62 272 59 281 62 C277 74 260 82 247 78"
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
        {flowerPaths.map((d) => (
          <path
            key={d}
            data-experience-flower
            d={d}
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
