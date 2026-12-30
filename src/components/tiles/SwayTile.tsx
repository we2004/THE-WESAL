import { animate, motion, useMotionValue } from "framer-motion"
import {
  useCallback,
  useEffect,
  useRef,
  type PointerEvent as ReactPointerEvent,
  type ReactNode,
  type Ref
} from "react"

type SwayTileProps = {
  children?: ReactNode
  className: string
  gridClassName: string
  isActive: boolean
  tileRef: Ref<HTMLDivElement>
}

function SwayTile({
  children,
  className,
  gridClassName,
  isActive,
  tileRef
}: SwayTileProps) {
  const prefersReducedMotion =
    typeof window !== "undefined" &&
    window.matchMedia("(prefers-reduced-motion: reduce)").matches
  const rotation = useMotionValue(0)
  const animation = useRef<ReturnType<typeof animate> | null>(null)
  const pointerWithin = useRef(false)
  const tapDirection = useRef(1)
  const lastTouchAt = useRef<number | null>(null)

  const startSway = useCallback(() => {
    const currentRotation = rotation.get()
    const velocity = rotation.getVelocity()
    const direction = velocity < 0 ? -1 : 1

    animation.current?.stop()
    animation.current = animate(
      rotation,
      [currentRotation, direction * 3, direction * -3, currentRotation],
      {
        duration: 1.3,
        ease: "easeInOut",
        repeat: Infinity,
        velocity
      }
    )
  }, [rotation])

  const settleSway = useCallback(() => {
    const velocity = rotation.getVelocity()

    animation.current?.stop()
    animation.current = animate(rotation, 0, {
      type: "spring",
      stiffness: 30,
      damping: 5,
      mass: 1,
      velocity,
      restDelta: 0.01,
      restSpeed: 0.01
    })
  }, [rotation])

  const handleMouseEnter = () => {
    if (prefersReducedMotion) return
    if (
      lastTouchAt.current !== null &&
      performance.now() - lastTouchAt.current < 700
    ) {
      return
    }

    pointerWithin.current = true
    if (isActive) startSway()
  }

  const handleMouseLeave = () => {
    if (prefersReducedMotion) return
    if (
      lastTouchAt.current !== null &&
      performance.now() - lastTouchAt.current < 700
    ) {
      return
    }

    pointerWithin.current = false
    if (isActive) settleSway()
  }

  const handlePointerUp = (event: ReactPointerEvent<HTMLDivElement>) => {
    if (prefersReducedMotion || !isActive || event.pointerType !== "touch") return

    lastTouchAt.current = performance.now()
    const currentRotation = rotation.get()
    const direction = tapDirection.current
    const velocity = rotation.getVelocity()

    tapDirection.current *= -1
    animation.current?.stop()
    animation.current = animate(
      rotation,
      [currentRotation, direction * 2.5, direction * -1.8, direction * 1, 0],
      {
        duration: 1.8,
        ease: "easeOut",
        velocity
      }
    )
  }

  useEffect(() => {
    if (!prefersReducedMotion && isActive && pointerWithin.current) startSway()
  }, [isActive, prefersReducedMotion, startSway])

  useEffect(
    () => () => {
      animation.current?.stop()
    },
    []
  )

  return (
    <div
      className={`${gridClassName} relative h-full min-w-0 touch-pan-y`}
      onMouseEnter={handleMouseEnter}
      onMouseLeave={handleMouseLeave}
      onPointerUp={handlePointerUp}
    >
      <motion.div
        ref={tileRef}
        className={className}
        style={{ rotate: rotation, transformOrigin: "center" }}
      >
        {children}
      </motion.div>
    </div>
  )
}

export default SwayTile
