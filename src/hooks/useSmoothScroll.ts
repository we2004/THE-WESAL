import Lenis from "lenis"
import { gsap } from "gsap"
import { ScrollTrigger } from "gsap/ScrollTrigger"

let lenis: Lenis | null = null
let tickerCallback: ((time: number) => void) | null = null

gsap.registerPlugin(ScrollTrigger)

function supportsTouchSync() {
  const { userAgent, maxTouchPoints } = navigator
  const iosVersion = /(?:iPhone|iPad|iPod).*?OS (\d+)[_.]/.exec(userAgent)
  const desktopIPad = /Macintosh/.test(userAgent) && maxTouchPoints > 1
  const version =
    iosVersion?.[1] ??
    (desktopIPad ? /Version\/(\d+)/.exec(userAgent)?.[1] : undefined)

  // Lenis touch synchronization can be unstable before iOS 16.
  return version === undefined || Number(version) >= 16
}

export function startSmoothScroll(initialPosition?: number) {
  if (
    lenis ||
    typeof ResizeObserver === "undefined" ||
    window.matchMedia("(prefers-reduced-motion: reduce)").matches
  ) {
    return
  }

  lenis = new Lenis({
    lerp: 0.05,
    smoothWheel: true,
    wheelMultiplier: 0.8,
    syncTouch: supportsTouchSync(),
    syncTouchLerp: 0.07,
    touchMultiplier: 0.9,
    touchInertiaExponent: 1.4
  })

  if (initialPosition !== undefined) {
    ScrollTrigger.clearScrollMemory("manual")
    lenis.scrollTo(initialPosition, { immediate: true, force: true })
  }

  tickerCallback = (time: number) => lenis?.raf(time * 1000)
  gsap.ticker.add(tickerCallback)
  gsap.ticker.lagSmoothing(0)
  lenis.on("scroll", ScrollTrigger.update)
  ScrollTrigger.refresh()
}

export function destroySmoothScroll() {
  if (tickerCallback) gsap.ticker.remove(tickerCallback)
  tickerCallback = null
  lenis?.destroy()
  lenis = null
}

export function stopSmoothScroll() {
  lenis?.stop()
}

export function resumeSmoothScroll() {
  if (!lenis) {
    startSmoothScroll()
    return
  }
  lenis.start()
}

export function getSmoothScroll() {
  return lenis
}
