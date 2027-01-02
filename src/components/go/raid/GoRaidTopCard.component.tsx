import {
  getBackgroundColor,
  getNameHeaderClass,
} from '~/modules/pokemonCard.module'
import GoFormBadge from '~/components/go/shared/GoFormBadge.component'
import { GoRaidEntry } from '~/components/go/shared/goRaidEntry.types'
import GoRaidMove from '~/components/go/shared/GoRaidMove.component'
import { GO_SHADOW_GLOW_CLASS } from '~/components/go/shared/goShadowGlow.constants'
import PokemonCardShell from '~/components/pokemonCard/PokemonCardShell.component'

interface GoRaidTopCardProps {
  rank: number
  entry: GoRaidEntry
}

const GoRaidTopCard = ({ rank, entry }: GoRaidTopCardProps) => {
  const dpsText = entry.dps.toFixed(1)
  const percentText = `${entry.percent.toFixed(1)}%`
  const shadowText = entry.isShadow ? '그림자 ' : ''
  const sameFormText =
    entry.sameFormCount > 0 ? `, 다른 폼 ${entry.sameFormCount}개도 같음` : ''
  const stats = [
    { label: 'DPS', value: dpsText },
    { label: '1위 대비', value: percentText },
  ]

  return (
    <li className="min-w-0 first:col-span-2 desktop:first:col-span-1">
      <PokemonCardShell
        href={entry.href}
        backgroundColor={getBackgroundColor(entry.types)}
        types={entry.types}
        imageSrc={entry.imageSrc}
        imageAlt={`${entry.name}의 이미지`}
        imageSize={{ width: 160, height: 160 }}
        imageShadowClassName={
          entry.isShadow ? GO_SHADOW_GLOW_CLASS.small : undefined
        }
        isHighPriority
        ariaLabel={`${rank}위 ${shadowText}${entry.name}, DPS ${dpsText}, 1위 대비 ${percentText}${sameFormText}`}
        ballBadge={
          (entry.isShadow || entry.isMega) && (
            <span className="absolute -left-1 -top-1 z-10 flex">
              <GoFormBadge kind={entry.isShadow ? 'shadow' : 'mega'} />
            </span>
          )
        }
        header={
          <div className="flex w-full min-w-0 flex-wrap items-center justify-between gap-x-2 gap-y-0.5 border-b border-solid border-card-accent pb-1 pl-1 desktop:pl-0">
            <p className="shrink-0 text-xs font-bold leading-tight text-black desktop:text-base">
              {rank}위
            </p>
            <h3
              className={`min-w-0 max-w-full break-words break-keep font-semibold leading-tight text-black ${getNameHeaderClass(entry.name)}`}
            >
              {entry.name}
            </h3>
          </div>
        }
      >
        <div className="mt-1.5 flex w-full flex-col gap-0.5 pl-2 desktop:mt-2 desktop:pr-2">
          {entry.sameFormCount > 0 && (
            <p className="break-keep text-[0.625rem] font-medium leading-3 text-black-2 desktop:text-xs">
              다른 폼 {entry.sameFormCount}개도 같아요
            </p>
          )}
          <dl className="flex flex-wrap items-center justify-between gap-x-0.5 border-b border-solid border-black-2/25 pb-0.5 text-2xs font-semibold leading-4 text-black desktop:text-sm desktop:leading-5">
            {stats.map(({ label, value }) => (
              <div
                key={label}
                className="flex items-baseline gap-0.5 whitespace-nowrap desktop:gap-1"
              >
                <dt className="text-[0.625rem] font-medium text-black-2 desktop:text-sm">
                  {label}
                </dt>
                <dd>{value}</dd>
              </div>
            ))}
          </dl>
          <dl className="flex flex-col gap-0.5">
            <GoRaidMove
              label="노말 어택"
              move={entry.fastMove}
              variant="card"
            />
            <GoRaidMove
              label="스페셜 어택"
              move={entry.chargedMove}
              variant="card"
            />
          </dl>
        </div>
      </PokemonCardShell>
    </li>
  )
}

export default GoRaidTopCard
