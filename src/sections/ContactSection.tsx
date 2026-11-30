import { useRef, type MouseEvent } from "react"
import GrainOverlay from "../components/GrainOverlay"
import ContactArtwork from "../components/contact/ContactArtwork"
import useContactEntranceAnimation from "../hooks/useContactEntranceAnimation"
import { getSmoothScroll } from "../hooks/useSmoothScroll"

const contactLinks = [
  {
    label: "email",
    href: "mailto:wsalasmayl363@gmail.com",
    external: false,
    width: "w-36",
    outline:
      "M10 40 C7 24 31 12 72 11 C113 7 165 9 186 28 C201 43 182 57 154 63 C122 71 70 67 39 61 C20 57 11 50 10 40 Z"
  },
  {
    label: "linkedin",
    href: "https://www.linkedin.com/in/wesal-ismail-410372330/",
    external: true,
    width: "w-44",
    outline:
      "M11 37 C11 18 43 8 83 11 C126 7 173 14 189 31 C201 46 177 61 146 65 C108 70 56 66 29 56 C16 51 10 45 11 37 Z"
  },
  {
    label: "github",
    href: "https://github.com/we2004",
    external: true,
    width: "w-40",
    outline:
      "M13 40 C7 26 34 12 66 12 C109 7 165 11 184 25 C202 39 185 55 158 63 C125 72 71 68 42 62 C25 58 16 50 13 40 Z"
  }
]

function handleBackToTop(event: MouseEvent<HTMLAnchorElement>) {
  if (event.metaKey || event.ctrlKey || event.shiftKey || event.altKey) return

  const lenis = getSmoothScroll()
  if (!lenis) return

  event.preventDefault()
  lenis.scrollTo(0, {
    immediate: window.matchMedia("(prefers-reduced-motion: reduce)").matches
  })
}

function ContactSection() {
  const sectionRef = useRef<HTMLElement>(null)
  useContactEntranceAnimation(sectionRef)

  return (
    <section
      ref={sectionRef}
      id="contact"
      aria-labelledby="contact-title"
      className="relative isolate min-h-svh overflow-x-clip bg-deep-slate text-warm-ivory"
    >
      <GrainOverlay opacity={0.14} />
      <div className="relative z-10 mx-auto flex min-h-svh w-full max-w-[112rem] flex-col px-4 py-[4.5svh] xs:px-6 md:px-8 xl:px-12 2xl:px-16">
        <p
          data-contact-intro
          className="text-[clamp(0.625rem,0.8vw,0.875rem)] font-light tracking-[0.16em]"
        >
          //05
        </p>
        <div className="grid flex-1 items-center gap-8 py-[clamp(2rem,5svh,4rem)] md:grid-cols-[minmax(0,7fr)_minmax(0,3fr)] md:gap-[clamp(1rem,2vw,2.5rem)]">
          <div className="@container min-w-0">
            <p
              data-contact-intro
              className="text-base font-light md:text-lg"
            >
              Have something in mind?
            </p>
            <h2
              id="contact-title"
              className="mt-3 font-display text-[min(17.2cqi,12rem)] leading-[0.91] tracking-[-0.065em]"
            >
              <span
                data-contact-title
                className="block text-[1.12em]"
              >
                LET'S
              </span>{" "}
              <span
                data-contact-title
                className="block text-warm-earth"
              >
                CONNECT.
              </span>
            </h2>
            <p
              data-contact-detail
              className="mt-5 text-base leading-relaxed font-light md:text-lg"
            >
              Something thoughtful, creative, or just a little different.
            </p>
            <ul className="mt-[clamp(1.5rem,5svh,3.5rem)] flex flex-wrap items-center gap-x-[clamp(0.5rem,1.8vw,1.25rem)] gap-y-4">
              {contactLinks.map(({ label, href, external, width, outline }) => (
                <li
                  key={label}
                  data-contact-detail
                  className="shrink-0"
                >
                  <a
                    href={href}
                    target={external ? "_blank" : undefined}
                    rel={external ? "noopener noreferrer" : undefined}
                    className={`group relative inline-grid h-16 ${width} place-items-center text-[clamp(1rem,1.3vw,1.2rem)] font-light tracking-[0.01em] text-warm-ivory no-underline focus-visible:outline-none`}
                  >
                    <svg
                      aria-hidden="true"
                      focusable="false"
                      viewBox="0 0 200 76"
                      preserveAspectRatio="none"
                      className="pointer-events-none absolute inset-0 size-full origin-center motion-safe:transition-transform motion-safe:duration-300 motion-safe:ease-out motion-safe:group-hover:-rotate-1 motion-safe:group-focus-visible:-rotate-1"
                    >
                      <path
                        d={outline}
                        fill="none"
                        stroke="var(--color-warm-earth)"
                        strokeWidth="1.5"
                        strokeLinecap="round"
                        strokeLinejoin="round"
                        vectorEffect="non-scaling-stroke"
                        className="motion-safe:transition-colors motion-safe:duration-300 group-hover:stroke-warm-ivory group-focus-visible:stroke-warm-ivory"
                      />
                    </svg>
                    <span className="relative">{label}</span>
                    <span
                      aria-hidden="true"
                      className="absolute -end-1 -top-1 text-[1.2em] leading-none text-warm-ivory motion-safe:transition-transform motion-safe:group-hover:-translate-y-0.5 motion-safe:group-hover:translate-x-0.5 rtl:rotate-[-90deg]"
                    >
                      ↗
                    </span>
                  </a>
                </li>
              ))}
            </ul>
          </div>
          <ContactArtwork />
        </div>
        <footer className="flex flex-wrap items-center justify-between gap-x-4 gap-y-2 border-t border-warm-ivory/35 pt-4 text-[clamp(0.625rem,0.9vw,0.8125rem)] tracking-[0.1em]">
          <p>DESIGNED &amp; DEVELOPED BY WESAL</p>
          <a
            href="#top"
            onClick={handleBackToTop}
            className="hover:text-warm-earth focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-warm-earth"
          >
            BACK TO TOP <span aria-hidden="true">↑</span>
          </a>
        </footer>
      </div>
    </section>
  )
}

export default ContactSection
