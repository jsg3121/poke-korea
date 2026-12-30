import { cache, Fragment } from 'react'
import { Metadata } from 'next'
import { notFound } from 'next/navigation'

import { getGoWebPageJsonLd } from '~/constants/goJsonLd'
import { GetGoPokemonDocument } from '~/graphql/gqlGenerated'
import {
  GetGoPokemonQuery,
  GetGoPokemonQueryVariables,
} from '~/graphql/typeGenerated'
import { initializeApollo } from '~/modules/apolloClient.module'
import { parseGoPokemonNumber } from '~/containers/go/pokemon/utils/goPokemonParams.util'
import {
  buildGoPokemonPath,
  GO_PATH,
} from '~/containers/go/shared/goPath.module'
import GoPokemon from '~/views/go/GoPokemon.view'

import {
  generateGoPokemonMetadata,
  getGoPokemonSeoText,
} from './_metadata/goPokemonMetadata'

interface GoPokemonPageProps {
  params: Promise<{ number: string }>
}

const fetchGoPokemon = cache(async (slug: string) => {
  const number = parseGoPokemonNumber(slug)
  if (number === undefined) return null

  const { data } = await initializeApollo().query<
    GetGoPokemonQuery,
    GetGoPokemonQueryVariables
  >({
    query: GetGoPokemonDocument,
    variables: { number },
  })
  return data.getGoPokemon ?? null
})

export const generateMetadata = async ({
  params,
}: GoPokemonPageProps): Promise<Metadata> => {
  const { number: slug } = await params
  const pokemon = await fetchGoPokemon(slug)

  if (!pokemon) {
    return { title: '포켓몬을 찾을 수 없습니다' }
  }

  return generateGoPokemonMetadata(pokemon.forms)
}

const GoPokemonPage = async ({ params }: GoPokemonPageProps) => {
  const { number: slug } = await params
  const pokemon = await fetchGoPokemon(slug)

  if (!pokemon) {
    notFound()
  }

  const { forms, sourceUpdatedAt } = pokemon
  const [{ name, number }] = forms
  const path = buildGoPokemonPath(number)
  const { title, description } = getGoPokemonSeoText(forms)
  const webPageJsonLd = getGoWebPageJsonLd({
    name: title,
    description,
    path,
    trail: [
      { name: '포켓몬 GO', path: GO_PATH },
      { name, path },
    ],
  })

  return (
    <Fragment>
      <GoPokemon forms={forms} sourceUpdatedAt={sourceUpdatedAt} />
      <script
        id="go-pokemon-webpage-jsonLd"
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(webPageJsonLd) }}
      />
    </Fragment>
  )
}

export default GoPokemonPage
