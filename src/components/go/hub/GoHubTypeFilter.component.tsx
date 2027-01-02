import { ChangeEvent } from 'react'

import { PokemonTypes } from '~/types/pokemonTypes.types'
import { PokemonType } from '~/graphql/typeGenerated'
import TypeChip from '~/components/chip/TypeChip.component'

const MAX_TYPE_SELECTION = 2

const TYPE_ENTRIES = Object.entries(PokemonTypes) as Array<
  [`${PokemonType}`, PokemonTypes]
>

interface GoHubTypeFilterProps {
  selectedTypes: Array<PokemonType>
  onChangeType: (type: PokemonType) => void
  onClickReset: () => void
}

const GoHubTypeFilter = ({
  selectedTypes,
  onChangeType,
  onClickReset,
}: GoHubTypeFilterProps) => {
  const isFull = selectedTypes.length >= MAX_TYPE_SELECTION

  const handleChangeType = (e: ChangeEvent<HTMLInputElement>) => {
    const type = Object.values(PokemonType).find(
      (value) => value === e.target.value,
    )
    if (type !== undefined) onChangeType(type)
  }

  const handleClickReset = () => {
    onClickReset()
  }

  return (
    <div
      role="group"
      aria-label="타입 필터"
      className="relative flex w-full items-center gap-2"
    >
      <ul className="flex min-w-0 flex-1 items-start gap-2 overflow-x-auto py-1 desktop:justify-between [&::-webkit-scrollbar]:hidden [-ms-overflow-style:none] [scrollbar-width:none]">
        {TYPE_ENTRIES.map(([value, label]) => {
          const active = selectedTypes.some((type) => type === value)
          return (
            <li key={value}>
              <TypeChip
                mode="multi"
                name="go-hub"
                value={value}
                label={label}
                active={active}
                disabled={!active && isFull}
                onChange={handleChangeType}
              />
            </li>
          )
        })}
      </ul>
      <button
        type="button"
        className="min-h-6 shrink-0 whitespace-nowrap text-xs text-primary-4 disabled:text-primary-2 desktop:ml-4"
        onClick={handleClickReset}
        disabled={selectedTypes.length === 0}
      >
        초기화
      </button>
    </div>
  )
}

export default GoHubTypeFilter
