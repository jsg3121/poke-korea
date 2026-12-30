import { cache, Fragment } from 'react'
import { Metadata } from 'next'
import { notFound } from 'next/navigation'

import { getGoWebPageJsonLd } from '~/constants/goJsonLd'
import { GetGoPokemonListDocument } from '~/graphql/gqlGenerated'
import {
  GetGoPokemonListQuery,
  GetGoPokemonListQueryVariables,
} from '~/graphql/typeGenerated'
import { initializeApollo } from '~/modules/apolloClient.module'
import {
  buildGoHubPath,
  GO_HUB_PAGE_SIZE,
  parseGoHubPage,
} from '~/containers/go/hub/utils/goHubPage.util'
import { GO_PATH } from '~/containers/go/shared/goPath.module'
import GoHub from '~/views/go/GoHub.view'

import {
  generateGoHubMetadata,
  getGoHubTitle,
  GO_HUB_DESCRIPTION,
} from './_metadata/goHubMetadata'

interface GoHubPageProps {
  searchParams: Promise<{ page?: string | Array<string> }>
}

const fetchGoHubPage = cache(async (page: number | undefined) => {
  if (page === undefined) return null

  const { data } = await initializeApollo().query<
    GetGoPokemonListQuery,
    GetGoPokemonListQueryVariables
  >({
    query: GetGoPokemonListDocument,
    variables: { input: { page, size: GO_HUB_PAGE_SIZE } },
  })
  return page <= data.getGoPokemonList.totalPages ? { page, data } : null
})

export const generateMetadata = async ({
  searchParams,
}: GoHubPageProps): Promise<Metadata> => {
  const { page } = await searchParams
  const hubPage = await fetchGoHubPage(parseGoHubPage(page))

  if (!hubPage) {
    return { title: '페이지를 찾을 수 없습니다' }
  }

  return generateGoHubMetadata(hubPage.page)
}

const GoHubPage = async ({ searchParams }: GoHubPageProps) => {
  const { page: pageParam } = await searchParams
  const hubPage = await fetchGoHubPage(parseGoHubPage(pageParam))

  if (!hubPage) {
    notFound()
  }

  const { page, data } = hubPage
  const webPageJsonLd = getGoWebPageJsonLd({
    name: getGoHubTitle(page),
    description: GO_HUB_DESCRIPTION,
    path: buildGoHubPath(page),
    trail: [{ name: '포켓몬 GO', path: GO_PATH }],
  })

  return (
    <Fragment>
      <GoHub startPage={page} initialData={data} />
      <script
        id="go-hub-webpage-jsonLd"
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(webPageJsonLd) }}
      />
    </Fragment>
  )
}

export default GoHubPage
