import { Metadata } from 'next'
import { notFound } from 'next/navigation'

import { GetChampionsPokemonListDocument } from '~/graphql/gqlGenerated'
import {
  ChampionsPokemonFilterInput,
  ChampionsPokemonSort,
  GetChampionsPokemonListQuery,
  GetChampionsPokemonListQueryVariables,
} from '~/graphql/typeGenerated'
import {
  getFormatShortLabel,
  parseFormatSlug,
  resolveFormatEnum,
} from '~/utils/championsFormat.util'
import {
  extractApolloState,
  initializeApollo,
} from '~/modules/apolloClient.module'
import { changeTypeArrayToString } from '~/modules/filter.module'
import ChampionsPokedex from '~/views/champions/ChampionsPokedex.view'
import Providers from '~/app/providers'

import { generateChampionsPokedexMetadata } from '../../_metadata/championsMetadata'

export const revalidate = 86400

type PageProps = {
  params: Promise<{ format: string }>
  searchParams: Promise<{
    type?: string
    search?: string
    sort?: string
  }>
}

export const generateMetadata = async ({
  params,
}: PageProps): Promise<Metadata> => {
  const { format } = await params
  const formatSlug = parseFormatSlug(format)

  if (!formatSlug) {
    return {
      title: '포켓몬 챔피언스 도감',
      robots: { index: false, follow: false },
    }
  }

  return generateChampionsPokedexMetadata(formatSlug)
}

const parseSort = (value: string | undefined): ChampionsPokemonSort => {
  if (value === 'dex') return ChampionsPokemonSort.DEX
  return ChampionsPokemonSort.USAGE
}

const ChampionsFormatListPage = async ({ params, searchParams }: PageProps) => {
  const { format } = await params
  const formatSlug = parseFormatSlug(format)

  if (!formatSlug) {
    notFound()
  }

  const formatEnum = resolveFormatEnum(formatSlug)

  const { type, search, sort } = await searchParams
  const sortEnum = parseSort(sort)

  const filterInput: ChampionsPokemonFilterInput = {
    ...(search && { search }),
    ...(type && { types: changeTypeArrayToString(type) }),
  }

  const apolloClient = initializeApollo()

  const { data } = await apolloClient.query<
    GetChampionsPokemonListQuery,
    GetChampionsPokemonListQueryVariables
  >({
    query: GetChampionsPokemonListDocument,
    variables: {
      input: {
        format: formatEnum,
        sort: sortEnum,
        filter: filterInput,
        pagination: {
          first: 20,
        },
      },
    },
    fetchPolicy: 'network-only',
    errorPolicy: 'all',
  })

  const pokemonList =
    data?.getChampionsPokemonList?.edges.map((edge) => edge.node) || []
  const hasNextPage = !!data?.getChampionsPokemonList?.pageInfo.hasNextPage
  const endCursor = data?.getChampionsPokemonList?.pageInfo.endCursor || null
  const totalCount = data?.getChampionsPokemonList?.totalCount || 0

  const initialApolloState = extractApolloState(apolloClient)

  const breadcrumbJsonLd = {
    '@context': 'https://schema.org',
    '@type': 'BreadcrumbList',
    itemListElement: [
      {
        '@type': 'ListItem',
        position: 1,
        name: '홈',
        item: 'https://poke-korea.com',
      },
      {
        '@type': 'ListItem',
        position: 2,
        name: `챔피언스 ${getFormatShortLabel(formatSlug)}`,
        item: `https://poke-korea.com/champions/${formatSlug}`,
      },
      {
        '@type': 'ListItem',
        position: 3,
        name: '도감',
        item: `https://poke-korea.com/champions/${formatSlug}/list`,
      },
    ],
  }

  const itemListJsonLd = {
    '@context': 'https://schema.org',
    '@type': 'ItemList',
    name: '포켓몬 챔피언스 포켓몬 목록',
    description: `포켓몬 챔피언스에 등장하는 ${totalCount}종 포켓몬`,
    numberOfItems: totalCount,
    itemListElement: pokemonList.slice(0, 10).map((pokemon, index) => ({
      '@type': 'ListItem',
      position: index + 1,
      name: pokemon.name,
      url: `https://poke-korea.com/champions/${formatSlug}/list/${pokemon.externalDexId}`,
    })),
  }

  return (
    <>
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(breadcrumbJsonLd) }}
      />
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(itemListJsonLd) }}
      />
      <Providers initialApolloState={initialApolloState}>
        <ChampionsPokedex
          pokemonList={pokemonList}
          hasNextPage={hasNextPage}
          endCursor={endCursor}
          totalCount={totalCount}
          initialFilter={filterInput}
          formatSlug={formatSlug}
          sort={sortEnum}
        />
      </Providers>
    </>
  )
}

export default ChampionsFormatListPage
