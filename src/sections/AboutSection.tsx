import { useRef } from "react"
import GrainOverlay from "../components/GrainOverlay"
import useAboutScrollAnimation from "../hooks/useAboutScrollAnimation"

const biography = [
  "Is a Software Engineering student at the University of Jeddah who loves building things and exploring what the web can become.",
  "Is currently drawn to creative frontend development, interactive design and animations. She is also exploring full-stack development, AI-powered products and different ways to automate workflows.",
  "Enjoys learning independently, experimenting with new ideas and figuring things out by building them. :)"
]

function AboutSection() {
  const sectionRef = useRef<HTMLElement>(null)
  const pathRef = useRef<SVGPathElement>(null)
  const titleRef = useRef<HTMLHeadingElement>(null)
  const paragraphRefs = useRef<HTMLParagraphElement[]>([])

  useAboutScrollAnimation({
    sectionRef,
    pathRef,
    titleRef,
    paragraphRefs
  })

  return (
    <section
      ref={sectionRef}
      aria-labelledby="about-title"
      className="relative isolate min-h-svh overflow-hidden bg-burnt-ochre"
    >
      <GrainOverlay opacity={0.16} />

      <svg
        aria-hidden="true"
        className="pointer-events-none absolute inset-x-0 top-[65%] z-0 h-[35%] w-full md:inset-0 md:h-full"
        focusable="false"
        preserveAspectRatio="none"
        viewBox="0 0 1000 800"
      >
        <path
          ref={pathRef}
          d="M 0 155 C 115 150 145 65 270 70 C 390 75 450 165 560 175 C 615 180 650 158 690 160 C 650 137 646 97 670 77 C 695 56 732 70 740 99 C 751 130 720 151 690 160 C 722 139 755 139 773 159 C 793 183 770 208 746 199 C 721 191 704 173 690 160 C 706 193 710 226 687 239 C 660 255 638 232 647 207 C 655 185 675 168 690 160 C 667 165 635 179 614 157 C 590 132 610 106 638 112 C 660 116 680 142 690 160 C 695 235 729 301 700 420 C 666 386 628 334 574 342 C 592 388 641 425 700 420 C 752 390 804 332 860 340 C 839 391 779 428 700 420 C 691 464 698 489 695 520 C 660 520 655 540 680 548 C 700 555 680 585 662 615 C 638 652 620 694 637 722 C 656 753 699 768 740 758 C 779 750 803 724 800 692 C 797 658 775 617 757 582 C 740 550 730 553 753 545 C 780 536 775 520 740 520 C 820 520 845 580 850 650 C 854 706 908 757 1000 770"
          fill="none"
          stroke="var(--color-warm-ivory)"
          strokeLinecap="round"
          strokeLinejoin="round"
          strokeWidth="3.5"
        />
      </svg>

      <div
        dir="ltr"
        className="relative z-10 flex min-h-svh w-full flex-col px-4 py-5 xs:px-6 xs:py-6 md:px-8 md:py-8"
      >
        <p className="font-sans text-[clamp(0.625rem,0.94vw,0.75rem)] font-light tracking-[0.16em] text-warm-ivory xs:text-[clamp(0.75rem,0.94vw,1.125rem)]">
          //01
        </p>

        <div className="flex flex-1 flex-col pt-7 md:justify-center md:pt-0">
          <h2
            id="about-title"
            ref={titleRef}
            className="whitespace-nowrap font-display text-[clamp(1.75rem,17.5vw,8.25rem)] leading-[0.78] tracking-[-0.08em] text-warm-ivory md:text-[clamp(8.25rem,10.3vw,12rem)]"
          >
            WESAL
          </h2>

          <div className="mt-6 max-w-[34rem] space-y-3 font-sans text-[clamp(0.8125rem,1.875vw,0.875rem)] leading-[1.55] text-warm-ivory md:mt-[clamp(2.25rem,2.8125vw,3.5rem)] md:max-w-[clamp(25rem,42.5vw,50rem)] md:space-y-[clamp(1rem,1.25vw,1.5rem)] md:text-[clamp(0.875rem,1.5625vw,1rem)] lg:text-[clamp(1rem,1.25vw,1.5rem)]">
            {biography.map((paragraph, index) => (
              <p
                key={paragraph}
                ref={(element) => {
                  if (element) paragraphRefs.current[index] = element
                }}
              >
                {paragraph}
              </p>
            ))}
          </div>
        </div>
      </div>
    </section>
  )
}

export default AboutSection
