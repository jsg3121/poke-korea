import { cache, Fragment } from 'react'
import { Metadata } from 'next'
import { notFound } from 'next/navigation'

import { GetGoRaidAttackersDocument } from '~/graphql/gqlGenerated'
import {
  GetGoRaidAttackersQuery,
  GetGoRaidAttackersQueryVariables,
  PokemonType,
} from '~/graphql/typeGenerated'
import { initializeApollo } from '~/modules/apolloClient.module'
import { toGoRaidEntry } from '~/containers/go/raid/modules/goRaidEntry.module'
import { parseGoRaidTypeSlug } from '~/containers/go/raid/modules/goRaidType.module'
import { GO_RAID_FILTER_POOL } from '~/containers/go/shared/go.constants'
import GoRaidAttackers from '~/views/go/GoRaidAttackers.view'

import {
  buildGoRaidJsonLd,
  generateGoRaidMetadata,
} from './_metadata/goRaidMetadata'

interface GoRaidAttackersPageProps {
  params: Promise<{ type: string }>
}

const fetchGoRaid = cache(async (type: PokemonType) => {
  const { data } = await initializeApollo().query<
    GetGoRaidAttackersQuery,
    GetGoRaidAttackersQueryVariables
  >({
    query: GetGoRaidAttackersDocument,
    variables: { type, limit: GO_RAID_FILTER_POOL },
  })
  const { attackers, sourceUpdatedAt } = data.getGoRaidAttackers

  return {
    entries: attackers.map((attacker) => toGoRaidEntry(attacker, type)),
    sourceUpdatedAt,
  }
})

export const generateMetadata = async ({
  params,
}: GoRaidAttackersPageProps): Promise<Metadata> => {
  const { type: slug } = await params
  const pokemonType = parseGoRaidTypeSlug(slug)

  if (!pokemonType) {
    return { title: '타입을 찾을 수 없습니다' }
  }

  const { entries } = await fetchGoRaid(pokemonType)

  return generateGoRaidMetadata(pokemonType, entries)
}

const GoRaidAttackersPage = async ({ params }: GoRaidAttackersPageProps) => {
  const { type: slug } = await params
  const pokemonType = parseGoRaidTypeSlug(slug)

  if (!pokemonType) {
    notFound()
  }

  const { entries, sourceUpdatedAt } = await fetchGoRaid(pokemonType)
  const webPageJsonLd = buildGoRaidJsonLd(pokemonType, entries)

  return (
    <Fragment>
      <GoRaidAttackers
        pokemonType={pokemonType}
        entries={entries}
        sourceUpdatedAt={sourceUpdatedAt}
      />
      <script
        id="go-raid-attackers-webpage-jsonLd"
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(webPageJsonLd) }}
      />
    </Fragment>
  )
}

export default GoRaidAttackersPage
