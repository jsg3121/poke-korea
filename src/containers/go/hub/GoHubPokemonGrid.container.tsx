import { memo } from 'react'

import GoHubPokemonItem from '~/components/go/hub/GoHubPokemonItem.component'

import { buildGoPokemonPath } from '../shared/goPath.module'
import { GoHubPokemon } from './goHub.types'

interface GoHubPokemonGridProps {
  pokemonList: ReadonlyArray<GoHubPokemon>
}

const GoHubPokemonGrid = ({ pokemonList }: GoHubPokemonGridProps) => {
  return (
    <ul className="grid grid-cols-2 gap-2 desktop:grid-cols-5 desktop:gap-3">
      {pokemonList.map(({ number, name, imageCode }) => (
        <GoHubPokemonItem
          key={number}
          href={buildGoPokemonPath(number)}
          number={number}
          name={name}
          imageCode={imageCode}
        />
      ))}
    </ul>
  )
}

export default memo(GoHubPokemonGrid)
