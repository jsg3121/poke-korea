import { getBackgroundColor } from '~/modules/pokemonCard.module'
import GoFormBadge from '~/components/go/shared/GoFormBadge.component'
import GoPokemonImage from '~/components/go/shared/GoPokemonImage.component'
import { GO_SHADOW_GLOW_CLASS } from '~/components/go/shared/goShadowGlow.constants'
import IntentLink from '~/components/link/IntentLink.component'
import Tag from '~/components/tag/Tag.component'

import { GoRaidEntry } from './goRaidEntry.types'
import GoRaidMove from './GoRaidMove.component'

interface GoRaidRankItemProps {
  rank: number
  entry: GoRaidEntry
  /** 타일을 놓는 배경의 밝기. 포커스와 호버 테두리 색을 맞춘다 */
  surface?: 'dark' | 'light'
}

const SURFACE_CLASS = {
  dark: {
    ring: 'ring-primary-4 ring-offset-2 ring-offset-primary-1',
    outline: 'focus-visible:after:outline-primary-4',
  },
  light: {
    ring: 'ring-primary-1 ring-offset-2 ring-offset-primary-4',
    outline: 'focus-visible:after:outline-primary-1',
  },
} as const

const STATS_CLASS = {
  inline: {
    list: 'flex flex-wrap items-baseline justify-between gap-x-2',
    item: 'flex items-baseline gap-1 whitespace-nowrap',
  },
  columns: {
    list: 'grid grid-cols-3 gap-x-2 desktop:flex desktop:flex-wrap desktop:items-baseline desktop:justify-between',
    item: 'flex flex-col items-center whitespace-nowrap desktop:flex-row desktop:items-baseline desktop:gap-1',
  },
} as const

const GoRaidRankItem = ({
  rank,
  entry,
  surface = 'dark',
}: GoRaidRankItemProps) => {
  const surfaceClass = SURFACE_CLASS[surface]
  const survivalStats =
    entry.survivalSeconds === undefined
      ? []
      : [
          {
            label: '버티는 시간',
            value: `${Math.round(entry.survivalSeconds)}초`,
          },
        ]
  const stats = [
    { label: 'DPS', value: entry.dps.toFixed(1) },
    ...survivalStats,
    { label: '1위 대비', value: `${entry.percent.toFixed(1)}%` },
  ]
  const statsClass =
    STATS_CLASS[survivalStats.length > 0 ? 'columns' : 'inline']
  const shadowGlowClassName = entry.isShadow
    ? ` ${GO_SHADOW_GLOW_CLASS.small}`
    : ''
  const [firstColor, secondColor] = getBackgroundColor(entry.types)
  const backgroundStyle = secondColor
    ? {
        backgroundImage: `linear-gradient(135deg, ${firstColor} 35%, ${secondColor} 65%)`,
      }
    : { backgroundColor: firstColor }

  return (
    <li
      className={`relative flex min-w-0 flex-col rounded-2xl p-3 text-black ${surfaceClass.ring} transition-shadow desktop:p-4 desktop:hover:ring-2`}
      style={backgroundStyle}
    >
      <div className="mb-3 flex gap-3">
        <div className="flex shrink-0 flex-col items-center gap-1">
          <span className="text-base font-bold leading-tight">{rank}위</span>
          <GoPokemonImage
            src={entry.imageSrc}
            alt={`${entry.name}의 이미지`}
            imageSize={{ width: 80, height: 80 }}
            sizeClassName={`h-16 w-16 desktop:h-20 desktop:w-20${shadowGlowClassName}`}
          />
        </div>
        <div className="flex min-w-0 flex-1 flex-col gap-2">
          <p className="flex flex-wrap items-center gap-x-1.5 gap-y-1">
            <IntentLink
              href={entry.href}
              className={`min-w-0 break-words break-keep text-base font-bold leading-tight text-black after:absolute after:inset-0 after:rounded-2xl hover:underline focus-visible:outline-none focus-visible:after:outline focus-visible:after:outline-2 focus-visible:after:outline-offset-2 ${surfaceClass.outline}`}
            >
              {entry.name}
            </IntentLink>
            {entry.isShadow && <GoFormBadge kind="shadow" />}
            {entry.isMega && <GoFormBadge kind="mega" />}
          </p>
          <div className="flex flex-wrap items-center gap-1">
            {entry.types.map((type) => (
              <Tag key={type} type={type} />
            ))}
            {entry.sameFormCount > 0 && (
              <p className="break-words break-keep text-xs text-black-2">
                다른 폼 {entry.sameFormCount}개도 같아요
              </p>
            )}
          </div>
          <dl className="grid grid-cols-[auto_minmax(0,1fr)] items-baseline gap-x-1.5 gap-y-1">
            <GoRaidMove
              label="노말 어택"
              move={entry.fastMove}
              variant="tile"
            />
            <GoRaidMove
              label="스페셜 어택"
              move={entry.chargedMove}
              variant="tile"
            />
          </dl>
        </div>
      </div>
      <div className="mt-auto">
        <dl className={`mb-1.5 ${statsClass.list}`}>
          {stats.map(({ label, value }) => (
            <div key={label} className={statsClass.item}>
              <dt className="text-xs text-black-2">{label}</dt>
              <dd className="text-base font-bold">{value}</dd>
            </div>
          ))}
        </dl>
        <div
          aria-hidden
          className="h-1.5 w-full overflow-hidden rounded-full bg-primary-1/10"
        >
          <div
            className="h-full rounded-full bg-primary-1"
            style={{ width: `${entry.percent}%` }}
          />
        </div>
      </div>
    </li>
  )
}

export default GoRaidRankItem
