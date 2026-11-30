import { useRef, type MouseEvent } from "react"
import GrainOverlay from "../components/GrainOverlay"
import ContactArtwork from "../components/contact/ContactArtwork"
import useContactEntranceAnimation from "../hooks/useContactEntranceAnimation"
import { getSmoothScroll } from "../hooks/useSmoothScroll"

const contactLinks = [
  { label: "Email", href: "mailto:wsalasmayl363@gmail.com", external: false },
  {
    label: "LinkedIn",
    href: "https://www.linkedin.com/in/wesal-ismail-410372330/",
    external: true
  },
  { label: "GitHub", href: "https://github.com/we2004", external: true }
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
            <ul className="mt-[clamp(1.5rem,5svh,3.5rem)] grid grid-cols-3 gap-[clamp(0.5rem,2.5vw,2.75rem)]">
              {contactLinks.map(({ label, href, external }) => (
                <li
                  key={label}
                  data-contact-detail
                >
                  <a
                    href={href}
                    target={external ? "_blank" : undefined}
                    rel={external ? "noopener noreferrer" : undefined}
                    className="group flex items-center justify-between gap-1 border-b border-warm-ivory/35 py-2 text-[clamp(0.6875rem,1.3vw,1.125rem)] tracking-[0.12em] uppercase hover:border-warm-earth focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-warm-earth"
                  >
                    {label}
                    <span
                      aria-hidden="true"
                      className="text-[1.35em] leading-none text-warm-earth motion-safe:transition-transform motion-safe:group-hover:-translate-y-0.5 motion-safe:group-hover:translate-x-0.5 rtl:rotate-[-90deg]"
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
