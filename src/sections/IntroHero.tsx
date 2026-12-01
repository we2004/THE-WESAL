import { useRef, type MouseEvent } from "react"
import GrainOverlay from "../components/GrainOverlay"
import SwayTile from "../components/tiles/SwayTile"
import useHeroEntranceAnimation from "../hooks/useHeroEntranceAnimation"
import {
  useSectionNavigation,
  useSectionStep
} from "../hooks/useSectionNavigation"

const firstName = ["W", "E", "S", "A", "L"]
const lastName = ["I", "S", "M", "A", "I", "L"]

function IntroHero() {
  const heroRef = useRef<HTMLElement>(null)
  const tileRefs = useRef<HTMLDivElement[]>([])
  const isHeroComplete = useHeroEntranceAnimation({ heroRef, tileRefs })
  const navigation = useSectionNavigation()
  useSectionStep(() => !isHeroComplete)

  const handleContactClick = (event: MouseEvent<HTMLAnchorElement>) => {
    if (event.metaKey || event.ctrlKey || event.shiftKey || event.altKey) return

    const contact = document.getElementById("contact")
    if (!navigation || !contact) return

    event.preventDefault()
    navigation.navigateTo(contact)
  }

  return (
    <main
      ref={heroRef}
      className="relative isolate flex min-h-svh flex-col justify-between overflow-hidden bg-deep-slate px-3 py-3 xs:px-5 xs:py-4 md:px-6 md:py-5 xl:px-8 xl:py-6"
    >
      <GrainOverlay />

      <header className="relative z-10 flex min-h-11 items-center justify-between gap-4 text-[0.625rem] font-light uppercase tracking-[0.16em] text-warm-ivory xs:text-xs">
        <p>Wesal Ismail</p>
        <a
          className="flex min-h-11 items-center justify-center text-end transition-opacity hover:opacity-70 focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-warm-ivory"
          href="#contact"
          onClick={handleContactClick}
        >
          Contact{" "}
          <span
            className="rtl:-scale-x-100"
            aria-hidden="true"
          >
            &nbsp;↗
          </span>
        </a>
      </header>

      <h1 className="sr-only">Wesal Ismail</h1>

      <div
        className="intro-grid relative z-10 mx-auto"
        dir="ltr"
        aria-hidden="true"
      >
        {firstName.map((letter, index) => (
          <SwayTile
            key={`first-${index}`}
            gridClassName="col-span-6"
            isActive={isHeroComplete}
            tileRef={(element) => {
              if (element) {
                tileRefs.current[index] = element
              }
            }}
            className="grid h-full w-full place-items-center rounded-md bg-warm-ivory font-display text-deep-slate [font-size:clamp(2.5rem,11vw,8.5rem)] leading-none"
          >
            {letter}
          </SwayTile>
        ))}

        {lastName.map((letter, index) => (
          <SwayTile
            key={`last-${index}`}
            gridClassName="col-span-5"
            isActive={isHeroComplete}
            tileRef={(element) => {
              if (element) {
                tileRefs.current[firstName.length + index] = element
              }
            }}
            className="grid h-full w-full place-items-center rounded-md bg-warm-ivory font-display text-deep-slate [font-size:clamp(2.25rem,9.5vw,7.25rem)] leading-none"
          >
            {letter}
          </SwayTile>
        ))}

        {firstName.map((_, index) => (
          <SwayTile
            key={`breathing-${index}`}
            gridClassName="col-span-6"
            isActive={isHeroComplete}
            tileRef={(element) => {
              if (element) {
                tileRefs.current[firstName.length + lastName.length + index] =
                  element
              }
            }}
            className="h-full w-full rounded-md bg-warm-ivory"
          />
        ))}
      </div>
    </main>
  )
}

export default IntroHero
