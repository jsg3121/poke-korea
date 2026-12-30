import { memo } from 'react'

import GoHubPokemonItem from '~/components/go/hub/GoHubPokemonItem.component'
import PokemonCardSkeleton from '~/components/pokemonCard/PokemonCardSkeleton.component'

import { buildGoPokemonPath } from '../shared/goPath.module'
import { GoHubPokemonEdges } from './goHub.types'
import { useGoHubPageUrl } from './hooks/useGoHubPageUrl'
import { GO_HUB_PAGE_SIZE } from './utils/goHubPage.util'

const SKELETON_COUNT = 4

const HIGH_PRIORITY_COUNT = 10

interface GoHubPokemonGridProps {
  edges: GoHubPokemonEdges
  startPage: number
  isPageUrlSynced: boolean
  isLoading: boolean
}

const GoHubPokemonGrid = ({
  edges,
  startPage,
  isPageUrlSynced,
  isLoading,
}: GoHubPokemonGridProps) => {
  const listRef = useGoHubPageUrl({
    startPage,
    itemCount: edges.length,
    enabled: isPageUrlSynced,
  })

  return (
    <ul
      ref={listRef}
      className="grid w-full grid-cols-2 justify-items-center gap-x-4 gap-y-6 desktop:grid-cols-5"
    >
      {edges.map(({ node }, index) => (
        <li
          key={node.id}
          className="w-full"
          data-page={
            index % GO_HUB_PAGE_SIZE === 0
              ? startPage + index / GO_HUB_PAGE_SIZE
              : undefined
          }
        >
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
