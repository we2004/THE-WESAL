import type { ReactNode } from "react"

type StackedSectionTransitionProps = {
  outgoing: ReactNode
  incoming: ReactNode
  coverAfterOutgoingAnimation?: boolean
}

function StackedSectionTransition({
  outgoing,
  incoming,
  coverAfterOutgoingAnimation = false
}: StackedSectionTransitionProps) {
  return (
    <div className="relative isolate">
      <div className="sticky top-0 z-0 min-h-svh motion-reduce:static">
        {outgoing}
      </div>
      <div
        className={`relative z-10${coverAfterOutgoingAnimation ? " motion-safe:-mt-[100svh]" : ""}`}
      >
        {incoming}
      </div>
    </div>
  )
}

export default StackedSectionTransition
