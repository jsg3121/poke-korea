import GoBadge from '~/components/go/shared/GoBadge.component'

import { GoRaidEntryMove } from './goRaidEntry.types'

interface GoRaidMoveProps {
  label: string
  move: GoRaidEntryMove
  /** row는 데스크톱에서 열 머리글이 라벨을 대신한다 */
  variant: 'card' | 'row'
}

const VARIANT_CLASS = {
  card: {
    label: '',
    name: 'text-2xs leading-4 desktop:text-sm desktop:leading-5',
  },
  row: { label: 'desktop:sr-only', name: 'text-sm leading-5' },
} as const

const GoRaidMove = ({ label, move, variant }: GoRaidMoveProps) => {
  const variantClass = VARIANT_CLASS[variant]

  return (
    <div className="flex min-w-0 items-baseline gap-1 desktop:gap-1.5">
      <dt
        className={`shrink-0 rounded bg-primary-3 px-1 text-[0.625rem] font-bold leading-4 text-primary-1 desktop:text-xs desktop:leading-5 ${variantClass.label}`}
      >
        {label}
      </dt>
      <dd
        className={`min-w-0 flex-1 break-words break-keep font-semibold text-black ${variantClass.name}`}
      >
        {move.name}
        {move.isLegacy && (
          <>
            {' '}
            <span className="inline-block rounded-md bg-primary-4">
              <GoBadge label="레거시" />
            </span>
          </>
        )}
      </dd>
    </div>
  )
}

export default GoRaidMove
