import GoBadge from '~/components/go/shared/GoBadge.component'

import { GoRaidEntryMove } from './goRaidEntry.types'

interface GoRaidMoveProps {
  label: string
  move: GoRaidEntryMove
  /** tile은 부모 dl이 2열 grid여야 한다. 라벨 칩의 폭을 부모의 열이 맞춘다 */
  variant: 'card' | 'tile'
}

const VARIANT_CLASS = {
  card: {
    wrapper: 'flex min-w-0 items-baseline gap-1 desktop:gap-1.5',
    label: 'shrink-0 text-[0.625rem]',
    name: 'flex-1 text-2xs leading-4 desktop:text-sm desktop:leading-5',
  },
  tile: {
    wrapper: 'contents',
    label: 'whitespace-nowrap text-center text-2xs',
    name: 'text-sm leading-5',
  },
} as const

const GoRaidMove = ({ label, move, variant }: GoRaidMoveProps) => {
  const variantClass = VARIANT_CLASS[variant]

  return (
    <div className={variantClass.wrapper}>
      <dt
        className={`rounded bg-primary-3 px-1 font-bold leading-4 text-primary-1 desktop:text-xs desktop:leading-5 ${variantClass.label}`}
      >
        {label}
      </dt>
      <dd
        className={`min-w-0 break-words break-keep font-semibold text-black ${variantClass.name}`}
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
