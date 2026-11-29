import { useRef } from "react"
import GrainOverlay from "../components/GrainOverlay"
import useArtisticInterludeAnimation from "../hooks/useArtisticInterludeAnimation"

const flowerPaths = [
  "M 272 800 C 272 770 268 740 276 710 C 282 686 278 668 268 650 C 258 632 260 612 276 604 C 292 596 306 608 306 624 C 306 642 290 650 276 650 C 268 650 260 646 254 640",
  "M 350 800 C 348 764 356 732 348 694 C 342 666 350 642 342 618 C 334 594 352 578 370 586 C 388 594 390 614 376 628 C 364 640 348 638 342 618 C 338 636 352 648 364 656 C 376 664 386 674 380 686 C 374 698 358 696 350 688",
  "M 428 800 C 430 752 420 714 432 676 C 442 646 430 616 438 590 C 446 564 470 552 488 566 C 506 580 500 606 480 616 C 462 626 442 618 438 590 C 424 608 422 628 430 644 C 438 660 452 668 464 678 C 476 688 472 702 458 706 C 444 710 434 700 430 688",
  "M 510 800 C 508 746 518 706 506 656 C 496 614 508 580 494 548 C 480 516 500 492 524 500 C 548 508 552 536 532 552 C 514 566 496 558 494 548 C 478 566 472 586 482 602 C 492 618 510 624 522 636 C 534 648 530 662 516 666 C 502 670 490 660 482 650",
  "M 594 800 C 592 752 602 716 590 678 C 580 646 588 618 578 592 C 568 566 586 544 608 550 C 630 556 636 582 616 596 C 598 610 582 602 578 592 C 566 610 560 628 568 644 C 576 660 592 668 604 678 C 616 688 612 702 598 706 C 584 710 574 698 568 686",
  "M 684 800 C 682 720 692 640 680 558 C 670 490 682 404 668 350 C 654 292 676 250 708 258 C 740 266 742 302 716 322 C 694 340 672 328 668 326 C 650 346 646 370 658 390 C 670 410 690 418 704 430 C 718 442 714 458 698 462 C 682 466 668 454 658 442",
  "M 776 800 C 774 748 782 704 770 656 C 760 616 772 582 758 544 C 744 506 764 478 792 482 C 820 486 826 518 802 536 C 782 552 762 542 758 544 C 744 566 742 588 752 606 C 762 624 782 634 794 646 C 806 658 802 672 788 676 C 774 680 762 668 752 656",
  "M 858 800 C 856 754 864 718 854 678 C 844 638 854 608 842 578 C 830 548 846 526 868 530 C 890 534 894 558 878 574 C 864 590 846 584 842 578 C 828 594 824 614 834 630 C 844 646 860 652 872 662 C 884 672 880 686 866 690 C 852 694 842 682 834 672",
  "M 948 800 C 946 768 952 738 946 706 C 940 678 946 654 938 632 C 930 610 944 592 962 596 C 980 600 982 620 970 632 C 958 644 946 640 938 632 C 926 648 922 666 930 680 C 938 694 952 700 962 708 C 972 716 968 728 956 732 C 944 736 934 726 930 716"
]

const breezeFlowerPaths = [
  "M 272 800 C 274 768 264 738 278 708 C 286 684 282 666 272 648 C 262 630 264 610 280 602 C 296 594 310 606 310 622 C 310 640 294 648 280 648 C 272 648 264 644 258 638",
  "M 350 800 C 352 762 364 730 356 692 C 350 664 358 640 350 616 C 342 592 360 576 378 584 C 396 592 398 612 384 626 C 372 638 356 636 350 616 C 346 634 360 646 372 654 C 384 662 394 672 388 684 C 382 696 366 694 358 686",
  "M 428 800 C 432 750 428 712 440 674 C 450 644 438 614 446 588 C 454 562 478 550 496 564 C 514 578 508 604 488 614 C 470 624 450 616 446 588 C 432 606 430 626 438 642 C 446 658 460 666 472 676 C 484 686 480 700 466 704 C 452 708 442 698 438 686",
  "M 510 800 C 512 744 526 704 514 654 C 504 612 516 578 502 546 C 488 514 508 490 532 498 C 556 506 560 534 540 550 C 522 564 504 556 502 546 C 486 564 480 584 490 600 C 500 616 518 622 530 634 C 542 646 538 660 524 664 C 510 668 498 658 490 648",
  "M 594 800 C 596 750 610 714 598 676 C 588 644 596 616 586 590 C 576 564 594 542 616 548 C 638 554 644 580 624 594 C 606 608 590 600 586 590 C 574 608 568 626 576 642 C 584 658 600 666 612 676 C 624 686 620 700 606 704 C 592 708 582 696 576 684",
  "M 684 800 C 686 718 700 638 688 556 C 678 488 690 402 676 348 C 662 290 684 248 716 256 C 748 264 750 300 724 320 C 702 338 680 326 676 324 C 658 344 654 368 666 388 C 678 408 698 416 712 428 C 726 440 722 456 706 460 C 690 464 676 452 666 440",
  "M 776 800 C 778 746 790 702 778 654 C 768 614 780 580 766 542 C 752 504 772 476 800 480 C 828 484 834 516 810 534 C 790 550 770 540 766 542 C 752 564 750 586 760 604 C 770 622 790 632 802 644 C 814 656 810 670 796 674 C 782 678 770 666 760 654",
  "M 858 800 C 860 752 872 716 862 676 C 852 636 862 606 850 576 C 838 546 854 524 876 528 C 898 532 902 556 886 572 C 872 588 854 582 850 576 C 836 592 832 612 842 628 C 852 644 868 650 880 660 C 892 670 888 684 874 688 C 860 692 850 680 842 670",
  "M 948 800 C 950 766 960 736 954 704 C 948 676 954 652 946 630 C 938 608 952 590 970 594 C 988 598 990 618 978 630 C 966 642 954 638 946 630 C 934 646 930 664 938 678 C 946 692 960 698 970 706 C 980 714 976 726 964 730 C 952 734 942 724 938 714"
]

function ArtisticInterlude() {
  const sectionRef = useRef<HTMLElement>(null)
  const wordRefs = useRef<HTMLSpanElement[]>([])
  const flowerRefs = useRef<SVGPathElement[]>([])

  useArtisticInterludeAnimation({
    sectionRef,
    wordRefs,
    flowerRefs,
    breezePaths: breezeFlowerPaths
  })

  const words = [
    ["like", "flowers"],
    ["in", "the", "breeze"],
    ["I", "sway"]
  ]

  return (
    <section
      ref={sectionRef}
      className="relative isolate h-svh overflow-hidden bg-deep-slate text-warm-ivory"
      aria-label="Artistic interlude"
    >
      <GrainOverlay />

      <div
        dir="ltr"
        className="absolute inset-x-0 top-[18%] z-10 px-5 font-sans text-[clamp(3.25rem,8vw,8.5rem)] font-light leading-[0.92] tracking-[-0.055em] text-warm-ivory xs:px-6 md:top-[20%] md:px-8 lg:px-[clamp(2.5rem,6vw,7.5rem)]"
        aria-label="like flowers in the breeze I sway"
      >
        {words.map((line, lineIndex) => (
          <p
            key={lineIndex}
            className="m-0 whitespace-nowrap"
          >
            {line.map((word, wordIndex) => (
              <span
                key={`${lineIndex}-${word}`}
                ref={(element) => {
                  if (!element) return
                  const index =
                    words
                      .slice(0, lineIndex)
                      .reduce((total, current) => total + current.length, 0) +
                    wordIndex
                  wordRefs.current[index] = element
                }}
              >
                {word}
                {wordIndex < line.length - 1 ? "\u00a0" : ""}
              </span>
            ))}
          </p>
        ))}
      </div>

      <svg
        aria-hidden="true"
        className="pointer-events-none absolute inset-x-0 bottom-0 z-0 h-[70%] w-full"
        focusable="false"
        preserveAspectRatio="none"
        viewBox="0 0 1000 800"
      >
        {flowerPaths.map((path, index) => (
          <path
            key={index}
            ref={(element) => {
              if (element) flowerRefs.current[index] = element
            }}
            d={path}
            fill="none"
            stroke="var(--color-warm-ivory)"
            strokeLinecap="round"
            strokeLinejoin="round"
            strokeWidth="3"
            vectorEffect="non-scaling-stroke"
          />
        ))}
      </svg>
    </section>
  )
}

export default ArtisticInterlude
