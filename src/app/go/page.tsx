import { Fragment } from 'react'

import { getGoWebPageJsonLd } from '~/constants/goJsonLd'
import { GetGoPokemonListDocument } from '~/graphql/gqlGenerated'
import {
  GetGoPokemonListQuery,
  GetGoPokemonListQueryVariables,
} from '~/graphql/typeGenerated'
import { initializeApollo } from '~/modules/apolloClient.module'
import { GO_PATH } from '~/containers/go/shared/goPath.module'
import GoHub from '~/views/go/GoHub.view'

import {
  GO_HUB_DESCRIPTION,
  GO_HUB_META,
  GO_HUB_TITLE,
} from './_metadata/goHubMetadata'

export const metadata = GO_HUB_META

const GO_HUB_PAGE_SIZE = 20

const GoHubPage = async () => {
  const { data } = await initializeApollo().query<
    GetGoPokemonListQuery,
    GetGoPokemonListQueryVariables
  >({
    query: GetGoPokemonListDocument,
    variables: { input: { page: 1, size: GO_HUB_PAGE_SIZE } },
  })
  const { edges, sourceUpdatedAt } = data.getGoPokemonList
  const pokemonList = edges.map(({ node: { number, name, imageCode } }) => ({
    number,
    name,
    imageCode,
  }))
  const webPageJsonLd = getGoWebPageJsonLd({
    name: GO_HUB_TITLE,
    description: GO_HUB_DESCRIPTION,
    path: GO_PATH,
    trail: [{ name: '포켓몬 GO', path: GO_PATH }],
  })

  return (
    <Fragment>
      <GoHub pokemonList={pokemonList} sourceUpdatedAt={sourceUpdatedAt} />
      <script
        id="go-hub-webpage-jsonLd"
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(webPageJsonLd) }}
      />
    </Fragment>
  )
}

export default GoHubPage
