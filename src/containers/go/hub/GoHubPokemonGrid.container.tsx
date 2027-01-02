import { memo } from 'react'

import { buildGoPokemonPath } from '~/modules/goPath.module'
import GoHubPokemonItem from '~/components/go/hub/GoHubPokemonItem.component'
import PokemonCardSkeleton from '~/components/pokemonCard/PokemonCardSkeleton.component'

import { GoHubPokemonEdges } from './goHub.types'

const SKELETON_COUNT = 4

const HIGH_PRIORITY_COUNT = 10

interface GoHubPokemonGridProps {
  edges: GoHubPokemonEdges
  isLoading: boolean
}

const GoHubPokemonGrid = ({ edges, isLoading }: GoHubPokemonGridProps) => {
  return (
    <ul className="grid w-full grid-cols-2 justify-items-center gap-x-4 gap-y-6 pt-2 desktop:grid-cols-[repeat(auto-fill,minmax(14rem,1fr))] desktop:gap-x-6 desktop:gap-y-8 desktop:pt-6">
      {edges.map(({ node }, index) => (
        <li key={node.id} className="w-full">
          <GoHubPokemonItem
            href={buildGoPokemonPath(node.number)}
            pokemon={node}
            isHighPriority={index < HIGH_PRIORITY_COUNT}
          />
        </li>
      ))}
      {isLoading &&
        Array.from({ length: SKELETON_COUNT }, (_, index) => (
          <li key={`skeleton-${index}`} className="w-full">
            <PokemonCardSkeleton />
          </li>
        ))}
    </ul>
  )
}

export default memo(GoHubPokemonGrid)
