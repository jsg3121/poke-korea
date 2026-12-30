import {
  getBackgroundColor,
  getNameHeaderClass,
} from '~/modules/pokemonCard.module'
import GoBadge from '~/components/go/shared/GoBadge.component'
import PokemonCardShell from '~/components/pokemonCard/PokemonCardShell.component'

import { GoRaidEntry } from './goRaidEntry.types'
import GoRaidMove from './GoRaidMove.component'

interface GoRaidTopCardProps {
  rank: number
  entry: GoRaidEntry
}

const GoRaidTopCard = ({ rank, entry }: GoRaidTopCardProps) => {
  const dpsText = entry.dps.toFixed(1)
  const percentText = `${entry.percent.toFixed(1)}%`
  const shadowText = entry.isShadow ? '그림자 ' : ''
  const stats = [
    { label: 'DPS', value: dpsText },
    { label: '1위 대비', value: percentText },
  ]

  return (
    <li className="flex min-w-0 flex-col gap-3 first:col-span-2 desktop:first:col-span-1">
      <div>
        <PokemonCardShell
          href={entry.href}
          backgroundColor={getBackgroundColor(entry.types)}
          types={entry.types}
          imageSrc={entry.imageSrc}
          imageAlt={`${entry.name}의 이미지`}
          imageSize={{ width: 160, height: 160 }}
          isHighPriority
          ariaLabel={`${rank}위 ${shadowText}${entry.name}, DPS ${dpsText}, 1위 대비 ${percentText}`}
          header={
            <div className="flex w-full min-w-0 flex-wrap items-center justify-between gap-x-2 gap-y-0.5 border-b border-solid border-card-accent pb-1">
              <p className="shrink-0 text-xs font-bold leading-tight text-black desktop:text-base">
                {rank}위
              </p>
              <h3
                className={`min-w-0 max-w-full break-words break-keep font-semibold leading-tight text-black ${getNameHeaderClass(entry.name)}`}
              >
                {entry.name}
              </h3>
              {(entry.isShadow || entry.isMega) && (
                <span className="ml-auto flex gap-1 rounded-md bg-primary-4">
                  {entry.isShadow && <GoBadge label="그림자" />}
                  {entry.isMega && <GoBadge label="메가" />}
                </span>
              )}
            </div>
          }
        >
          <dl className="mt-2 w-full px-2 desktop:mt-4">
            {stats.map(({ label, value }) => (
              <div key={label} className="flex items-center justify-between">
                <dt className="text-2xs leading-4 desktop:text-sm desktop:leading-6">
                  {label}
                </dt>
                <dd className="text-2xs font-bold leading-4 text-black desktop:text-sm desktop:leading-6">
                  {value}
                </dd>
              </div>
            ))}
          </dl>
        </PokemonCardShell>
      </div>
      <dl className="mx-auto flex w-full min-w-36 max-w-48 flex-1 flex-col gap-1 rounded-xl bg-primary-4 p-2 desktop:max-w-56 desktop:p-3">
        <GoRaidMove label="노말 어택" move={entry.fastMove} />
        <GoRaidMove label="스페셜 어택" move={entry.chargedMove} />
      </dl>
    </li>
  )
}

export default GoRaidTopCard
