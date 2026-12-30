import GoBadge from '~/components/go/shared/GoBadge.component'
import Image from '~/components/Image.component'
import IntentLink from '~/components/link/IntentLink.component'

import { GoRaidEntry } from './goRaidEntry.types'
import GoRaidMove from './GoRaidMove.component'

interface GoRaidRankItemProps {
  rank: number
  entry: GoRaidEntry
}

const GoRaidRankItem = ({ rank, entry }: GoRaidRankItemProps) => {
  return (
    <li className="relative flex items-center gap-2 rounded-2xl bg-primary-4 p-3 desktop:gap-4 desktop:px-5">
      <span className="w-6 shrink-0 text-center text-base font-bold text-primary-1 desktop:w-8">
        {rank}
        <span className="sr-only">위</span>
      </span>
      <span className="block h-12 w-12 shrink-0 desktop:h-16 desktop:w-16">
        <Image
          alt={`${entry.name}의 이미지`}
          src={entry.imageSrc}
          width="100%"
          height="100%"
          imageSize={{ width: 64, height: 64 }}
          loading="lazy"
        />
      </span>
      <div className="min-w-0 flex-1">
        <p className="flex flex-wrap items-center gap-x-1.5 gap-y-1">
          <IntentLink
            href={entry.href}
            className="break-keep text-base font-bold text-primary-1 after:absolute after:inset-0 after:rounded-2xl hover:underline focus-visible:outline-none focus-visible:after:outline focus-visible:after:outline-2 focus-visible:after:outline-offset-2 focus-visible:after:outline-primary-4"
          >
            {entry.name}
          </IntentLink>
          {entry.isShadow && <GoBadge label="그림자" />}
          {entry.isMega && <GoBadge label="메가" />}
        </p>
        <dl className="mt-1 flex flex-col gap-x-6 gap-y-0.5 desktop:flex-row desktop:flex-wrap">
          <GoRaidMove label="노말 어택" move={entry.fastMove} />
          <GoRaidMove label="스페셜 어택" move={entry.chargedMove} />
        </dl>
      </div>
      <dl className="shrink-0 text-right text-primary-1">
        <div>
          <dt className="inline text-2xs desktop:text-xs">DPS</dt>{' '}
          <dd className="inline text-base font-bold">{entry.dps.toFixed(1)}</dd>
        </div>
        <div>
          <dt className="sr-only">1위 대비</dt>
          <dd className="text-xs desktop:text-sm">
            {entry.percent.toFixed(1)}%
          </dd>
        </div>
      </dl>
    </li>
  )
}

export default GoRaidRankItem
