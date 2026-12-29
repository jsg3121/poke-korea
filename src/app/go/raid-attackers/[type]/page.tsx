import { Fragment } from 'react'
import { Metadata } from 'next'
import { notFound } from 'next/navigation'

import { getGoRaidEntries } from '~/containers/go/raid/modules/goRaidEntry.module'
import { parseGoRaidTypeSlug } from '~/containers/go/raid/modules/goRaidType.module'
import { getGoDataMeta } from '~/containers/go/shared/goData.module'
import GoRaidAttackers from '~/views/go/GoRaidAttackers.view'

import {
  buildGoRaidJsonLd,
  generateGoRaidMetadata,
} from './_metadata/goRaidMetadata'

interface GoRaidAttackersPageProps {
  params: Promise<{ type: string }>
}

export const generateMetadata = async ({
  params,
}: GoRaidAttackersPageProps): Promise<Metadata> => {
  const { type: slug } = await params
  const pokemonType = parseGoRaidTypeSlug(slug)

  if (!pokemonType) {
    return { title: '타입을 찾을 수 없습니다' }
  }

  return generateGoRaidMetadata(pokemonType)
}

const GoRaidAttackersPage = async ({ params }: GoRaidAttackersPageProps) => {
  const { type: slug } = await params
  const pokemonType = parseGoRaidTypeSlug(slug)

  if (!pokemonType) {
    notFound()
  }

  const webPageJsonLd = buildGoRaidJsonLd(pokemonType)

  return (
    <Fragment>
      <GoRaidAttackers
        pokemonType={pokemonType}
        entries={getGoRaidEntries(pokemonType)}
        sourceUpdatedAt={getGoDataMeta().sourceUpdatedAt}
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
