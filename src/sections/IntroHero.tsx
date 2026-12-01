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

        <SwayTile
          gridClassName="col-span-6 [container-type:inline-size]"
          isActive={isHeroComplete}
          tileRef={(element) => {
            if (element) {
              tileRefs.current[firstName.length + lastName.length] = element
            }
          }}
          className="grid h-full w-full place-items-center px-[12%] rounded-md bg-warm-ivory text-center font-display text-burnt-ochre [font-size:clamp(0.75rem,22cqw,3.25rem)] leading-[0.82] tracking-[-0.045em] md:[font-size:clamp(1.25rem,3.5vw,3.25rem)]"
        >
          <span>
            FRONT
            <br />
            END
          </span>
        </SwayTile>

        <SwayTile
          gridClassName="col-span-6 [container-type:inline-size]"
          isActive={isHeroComplete}
          tileRef={(element) => {
            if (element) {
              tileRefs.current[firstName.length + lastName.length + 1] = element
            }
          }}
          className="grid h-full w-full place-items-center px-[12%] rounded-md bg-warm-ivory text-center font-display text-burnt-ochre [font-size:clamp(0.75rem,22cqw,3.25rem)] leading-none tracking-[-0.045em] md:[font-size:clamp(1.25rem,3.5vw,3.25rem)]"
        >
          WEB
        </SwayTile>

        <SwayTile
          gridClassName="col-span-6 [container-type:inline-size]"
          isActive={isHeroComplete}
          tileRef={(element) => {
            if (element) {
              tileRefs.current[firstName.length + lastName.length + 2] = element
            }
          }}
          className="grid h-full w-full place-items-center px-[12%] rounded-md bg-warm-ivory text-center font-display text-burnt-ochre [font-size:clamp(0.75rem,22cqw,3.25rem)] leading-[0.82] tracking-[-0.045em] md:[font-size:clamp(1.25rem,3.5vw,3.25rem)]"
        >
          <span>
            DEVE
            <br />
            LOPER
          </span>
        </SwayTile>

        <SwayTile
          gridClassName="col-span-6 [container-type:inline-size]"
          isActive={isHeroComplete}
          tileRef={(element) => {
            if (element) {
              tileRefs.current[firstName.length + lastName.length + 3] = element
            }
          }}
          className="grid h-full w-full place-items-center rounded-md bg-warm-ivory"
        >
          <svg
            aria-hidden="true"
            viewBox="0 0 120 120"
            className="h-[70%] w-[70%] md:h-[78%] md:w-[78%]"
            fill="none"
          >
            <path
              d="M60 108 C65 82 61 61 55 43 C43 35 34 24 43 18 C52 12 59 25 55 43 C61 24 68 10 76 16 C84 23 74 36 55 43 C76 31 93 35 92 44 C91 54 72 51 55 43"
              stroke="var(--color-burnt-ochre)"
              strokeWidth="2.6"
              strokeLinecap="round"
              strokeLinejoin="round"
              vectorEffect="non-scaling-stroke"
            />
          </svg>
        </SwayTile>

        <SwayTile
          gridClassName="col-span-6 [container-type:inline-size]"
          isActive={isHeroComplete}
          tileRef={(element) => {
            if (element) {
              tileRefs.current[firstName.length + lastName.length + 4] = element
            }
          }}
          className="grid h-full w-full place-items-center rounded-md bg-warm-ivory"
        >
          <svg
            aria-hidden="true"
            viewBox="0 0 120 120"
            className="h-[70%] w-[70%] rotate-180 md:h-[78%] md:w-[78%]"
            fill="none"
          >
            <path
              d="M60 31 C54 19 42 12 30 18 C17 25 20 45 38 51 C22 49 12 57 16 69 C21 82 40 78 51 65 C57 58 63 58 69 65 C80 78 99 82 104 69 C108 57 98 49 82 51 C100 45 103 25 90 18 C78 12 66 19 60 31 M60 31 C58 48 58 73 60 91"
              stroke="var(--color-burnt-ochre)"
              strokeWidth="2.4"
              strokeLinecap="round"
              strokeLinejoin="round"
              vectorEffect="non-scaling-stroke"
            />
            <path
              d="M60 91 C57 100 52 105 47 108 M60 91 C63 100 68 105 73 108"
              stroke="var(--color-burnt-ochre)"
              strokeWidth="2.2"
              strokeLinecap="round"
              vectorEffect="non-scaling-stroke"
            />
          </svg>
        </SwayTile>
      </div>
    </main>
  )
}

export default IntroHero
