import GoFormBadge from '~/components/go/shared/GoFormBadge.component'
import GoPokemonImage from '~/components/go/shared/GoPokemonImage.component'
import IntentLink from '~/components/link/IntentLink.component'
import Tag from '~/components/tag/Tag.component'

import { GoRaidEntry } from './goRaidEntry.types'
import GoRaidMove from './GoRaidMove.component'
import { GO_RAID_RANK_GRID } from './goRaidRank.constants'

interface GoRaidRankItemProps {
  rank: number
  entry: GoRaidEntry
}

const GoRaidRankItem = ({ rank, entry }: GoRaidRankItemProps) => {
  const stats = [
    { label: 'DPS', value: entry.dps.toFixed(1) },
    { label: '1위 대비', value: `${entry.percent.toFixed(1)}%` },
  ]

  return (
    <li
      className={`relative grid grid-cols-[1.5rem_3rem_minmax(0,1fr)_auto] items-center gap-x-2 gap-y-1.5 rounded-2xl bg-primary-4 p-3 ${GO_RAID_RANK_GRID}`}
    >
      <span className="row-span-2 text-center text-base font-bold text-primary-1 desktop:row-auto">
        {rank}
        <span className="sr-only">위</span>
      </span>
      <div className="row-span-2 desktop:row-auto">
        <GoPokemonImage
          src={entry.imageSrc}
          alt={`${entry.name}의 이미지`}
          imageSize={{ width: 64, height: 64 }}
          sizeClassName="h-12 w-12 desktop:h-16 desktop:w-16"
        />
      </div>
      <div className="min-w-0">
        <p className="flex flex-wrap items-center gap-x-1.5 gap-y-1">
          <IntentLink
            href={entry.href}
            className="min-w-0 break-words break-keep text-base font-bold text-primary-1 after:absolute after:inset-0 after:rounded-2xl hover:underline focus-visible:outline-none focus-visible:after:outline focus-visible:after:outline-2 focus-visible:after:outline-offset-2 focus-visible:after:outline-primary-4"
          >
            {entry.name}
          </IntentLink>
          {entry.isShadow && <GoFormBadge kind="shadow" />}
          {entry.isMega && <GoFormBadge kind="mega" />}
        </p>
        <div className="mt-1 flex flex-wrap gap-1">
          {entry.types.map((type) => (
            <Tag key={type} type={type} />
          ))}
        </div>
        {entry.sameFormCount > 0 && (
          <p className="mt-1 break-words break-keep text-xs text-primary-1">
            다른 폼 {entry.sameFormCount}개도 같아요
          </p>
        )}
      </div>
      <dl className="col-span-2 col-start-3 row-start-2 flex flex-col gap-1 desktop:contents">
        <GoRaidMove label="노말 어택" move={entry.fastMove} variant="row" />
        <GoRaidMove
          label="스페셜 어택"
          move={entry.chargedMove}
          variant="row"
        />
      </dl>
      <dl className="col-start-4 row-start-1 text-primary-1 desktop:contents">
        {stats.map(({ label, value }) => (
          <div
            key={label}
            className="flex items-baseline justify-end gap-1 whitespace-nowrap"
          >
            <dt className="text-2xs desktop:sr-only">{label}</dt>
            <dd className="text-base font-bold">{value}</dd>
          </div>
        ))}
      </dl>
    </li>
  )
}

export default GoRaidRankItem
