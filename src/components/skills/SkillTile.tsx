import type { CSSProperties } from "react"
import type { Skill } from "../../data/skills"
import { SkillTileGrainOverlay } from "../GrainOverlay"

const backgrounds = {
  "deep-slate": "bg-deep-slate",
  "warm-ivory": "bg-warm-ivory",
  "earth-shadow": "bg-earth-shadow",
  "burnt-ochre": "bg-burnt-ochre",
  "dusty-blue": "bg-dusty-blue",
  "warm-earth": "bg-warm-earth"
}

const foregrounds = {
  "deep-slate": "text-deep-slate",
  "warm-ivory": "text-warm-ivory"
}

type SkillTileProps = {
  skill: Skill
}

function SkillTile({ skill }: SkillTileProps) {
  const [background, foreground] = skill.colors
  const style = {
    "--tile-angle": `${skill.rotation}deg`
  } as CSSProperties

  return (
    <li
      data-skill-tile
      className="group/skill relative h-[clamp(4.75rem,9vw,6.25rem)] w-[clamp(4.25rem,7.4vw,5.75rem)] shrink-0"
      style={style}
    >
      <div
        className={`pointer-events-none relative isolate grid size-full origin-center rotate-(--tile-angle) grid-rows-[minmax(0,1fr)_auto] items-center justify-items-center gap-[0.165rem]
          overflow-clip px-1 py-2 [box-shadow:0.2rem_0.26rem_0_color-mix(in_srgb,var(--color-earth-shadow)_15%,transparent)]
          pointer-fine:group-hover/skill:rotate-0 [@media(hover:hover)]:pointer-fine:motion-safe:transition-[rotate] [@media(hover:hover)]:pointer-fine:motion-safe:duration-300 [@media(hover:hover)]:pointer-fine:motion-safe:[transition-timing-function:ease-in-out] ${backgrounds[background]} ${foregrounds[foreground]}`}
      >
        <SkillTileGrainOverlay />
        {"icon" in skill.mark ? (
          <span
            aria-hidden="true"
            className="h-full w-[56%] bg-current mask-contain mask-center mask-no-repeat"
            style={{
              maskImage: `url(/skills/${skill.mark.icon}.svg)`
            }}
          />
        ) : (
          <span
            aria-hidden="true"
            className="font-display text-[clamp(1.5rem,2.5vw,2.25rem)] leading-none tracking-[-0.06em]"
          >
            {skill.mark.text}
          </span>
        )}
        <span className="relative text-center text-[clamp(0.6875rem,0.9vw,0.8125rem)] leading-[1.1]">
          {skill.name}
        </span>
      </div>
    </li>
  )
}

export default SkillTile
