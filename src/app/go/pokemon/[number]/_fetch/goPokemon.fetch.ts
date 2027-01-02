import { cache } from 'react'

import { GetGoPokemonDocument } from '~/graphql/gqlGenerated'
import {
  GetGoPokemonQuery,
  GetGoPokemonQueryVariables,
} from '~/graphql/typeGenerated'
import { initializeApollo } from '~/modules/apolloClient.module'
import { getGoFormItems } from '~/containers/go/pokemon/utils/goFormItems.util'
import { parseGoPokemonNumber } from '~/containers/go/pokemon/utils/goPokemonParams.util'

/**
 * 도감번호의 전환 항목 목록을 가져온다.
 *
 * @param numberSlug - URL의 도감번호
 * @returns 번호가 잘못됐거나 데이터가 없으면 null
 */
export const fetchGoPokemon = cache(async (numberSlug: string) => {
  const number = parseGoPokemonNumber(numberSlug)
  if (number === undefined) return null

  const { data } = await initializeApollo().query<
    GetGoPokemonQuery,
    GetGoPokemonQueryVariables
  >({
    query: GetGoPokemonDocument,
    variables: { number },
  })
  if (!data.getGoPokemon) return null

  const { forms, sourceUpdatedAt } = data.getGoPokemon
  return { items: getGoFormItems(forms), sourceUpdatedAt }
})
