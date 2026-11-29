import type { ReactNode } from "react"
import "./StackedSectionTransition.css"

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
        className={`relative z-10${coverAfterOutgoingAnimation ? " stacked-incoming-after-pin" : ""}`}
      >
        {incoming}
      </div>
    </div>
  )
}

export default StackedSectionTransition
