import { memo } from 'react'

import { GoPokemonListItemFragment } from '~/graphql/typeGenerated'
import { getImageSrc } from '~/modules/image.module'
import {
  getBackgroundColor,
  getNameHeaderClass,
  pokemonNumberFormat,
} from '~/modules/pokemonCard.module'
import PokemonCardShell from '~/components/pokemonCard/PokemonCardShell.component'

interface GoHubPokemonItemProps {
  href: string
  pokemon: GoPokemonListItemFragment
  isHighPriority: boolean
}

const STAT_ROWS: ReadonlyArray<{
  label: string
  key: 'attack' | 'defense' | 'stamina'
}> = [
  { label: '공격', key: 'attack' },
  { label: '방어', key: 'defense' },
  { label: '체력', key: 'stamina' },
]

const GoHubPokemonItem = ({
  href,
  pokemon,
  isHighPriority,
}: GoHubPokemonItemProps) => {
  const { number, name, imageCode, types, maxCp } = pokemon

  return (
    <PokemonCardShell
      href={href}
      backgroundColor={getBackgroundColor(types)}
      types={types}
      imageSrc={getImageSrc({ imageCode, isShiny: false })}
      imageAlt={`${name} 포켓몬 이미지`}
      imageSize={{ width: 160, height: 160 }}
      isHighPriority={isHighPriority}
      ariaLabel={`포켓몬 ${name} 카드`}
      header={
        <div className="flex w-full flex-wrap content-start items-start justify-between gap-x-2 gap-y-0.5 border-b border-solid border-card-accent pb-1">
          <p className="flex-shrink-0 text-xs font-medium leading-tight text-black-2 desktop:text-base">
            No.{pokemonNumberFormat(number)}
          </p>
          <h3
            className={`break-keep font-semibold leading-tight text-black ${getNameHeaderClass(name)}`}
          >
            {name}
          </h3>
        </div>
      }
    >
      <dl
        className="mt-2 grid w-full grid-cols-2 gap-x-2 pl-2 text-2xs leading-4 desktop:mt-4 desktop:gap-x-4 desktop:text-sm desktop:leading-6"
        aria-label="능력치"
      >
        <div className="flex justify-between gap-1">
          <dt className="whitespace-nowrap">
            <span aria-hidden="true">CP</span>
            <span className="sr-only">최대 CP (레벨 50)</span>
          </dt>
          <dd className="font-bold text-black">
            {maxCp.toLocaleString('ko-KR')}
          </dd>
        </div>
        {STAT_ROWS.map(({ label, key }) => (
          <div key={key} className="flex justify-between gap-1">
            <dt className="whitespace-nowrap">{label}</dt>
            <dd className="font-bold text-black">{pokemon[key]}</dd>
          </div>
        ))}
      </dl>
    </PokemonCardShell>
  )
}

export default memo(GoHubPokemonItem)
