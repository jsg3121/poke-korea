import GoBadge from '~/components/go/shared/GoBadge.component'

import { GoRaidEntryMove } from './goRaidEntry.types'

interface GoRaidMoveProps {
  label: string
  move: GoRaidEntryMove
}

const GoRaidMove = ({ label, move }: GoRaidMoveProps) => {
  return (
    <div className="flex flex-wrap items-center gap-x-1.5">
      <dt className="text-2xs text-primary-2 desktop:text-xs">{label}</dt>
      <dd className="flex flex-wrap items-center gap-x-1.5 text-sm font-medium text-primary-1">
        {move.name}
        {move.isLegacy && <GoBadge label="레거시" />}
      </dd>
    </div>
  )
}

export default GoRaidMove
