import type { ReactNode } from "react"

type StackedSectionTransitionProps = {
  outgoing: ReactNode
  incoming: ReactNode
}

function StackedSectionTransition({
  outgoing,
  incoming
}: StackedSectionTransitionProps) {
  return (
    <div className="relative isolate">
      <div className="sticky top-0 z-0 min-h-svh motion-reduce:static">
        {outgoing}
      </div>
      <div className="relative z-10">{incoming}</div>
    </div>
  )
}

export default StackedSectionTransition
