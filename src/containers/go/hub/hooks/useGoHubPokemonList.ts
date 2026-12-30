import { useState } from 'react'
import { ApolloClient, useApolloClient } from '@apollo/client'

import {
  GetGoPokemonListDocument,
  useGetGoPokemonListQuery,
} from '~/graphql/gqlGenerated'
import {
  GetGoPokemonListQuery,
  GetGoPokemonListQueryVariables,
} from '~/graphql/typeGenerated'

import { GoHubPokemonEdges } from '../goHub.types'
import { GO_HUB_PAGE_SIZE } from '../utils/goHubPage.util'

const EMPTY_EDGES: GoHubPokemonEdges = []

interface UseGoHubPokemonListParams {
  startPage: number
  initialData: GetGoPokemonListQuery
  search: string
}

interface LoadState {
  key: string
  status: 'loading' | 'error'
}

const buildVariables = (
  page: number,
  search: string,
): GetGoPokemonListQueryVariables => ({
  input: {
    page,
    size: GO_HUB_PAGE_SIZE,
    ...(search !== '' && { search }),
  },
})

/**
 * 서버가 준 첫 묶음을 캐시에 넣는다.
 *
 * @remarks
 * - 같은 쪽에서 시작한 목록이 남아 있으면 그대로 둔다. 뒤로 돌아왔을 때 이어 본 위치가 유지된다.
 * - 다른 쪽에서 시작한 목록은 덮어쓴다. 병합하면 쪽 순서가 섞인다.
 */
const seedInitialPage = (
  client: ApolloClient<object>,
  startPage: number,
  initialData: GetGoPokemonListQuery,
) => {
  const options = {
    query: GetGoPokemonListDocument,
    variables: buildVariables(startPage, ''),
  }
  const cachedEdges = client.cache.readQuery<
    GetGoPokemonListQuery,
    GetGoPokemonListQueryVariables
  >(options)?.getGoPokemonList.edges
  const initialEdges = initialData.getGoPokemonList.edges

  if (cachedEdges && cachedEdges[0]?.node.id === initialEdges[0]?.node.id) {
    return
  }

  client.cache.writeQuery<
    GetGoPokemonListQuery,
    GetGoPokemonListQueryVariables
  >({
    ...options,
    data: initialData,
    overwrite: true,
    broadcast: false,
  })
}

/**
 * GO 허브의 포켓몬 목록과 이어 불러오기.
 *
 * @param startPage - 처음 연 쪽. 검색 결과는 항상 1쪽부터 시작한다
 * @param initialData - 서버가 받은 startPage의 응답
 * @param search - 검색어. 빈 문자열이면 전체 목록
 */
export const useGoHubPokemonList = ({
  startPage,
  initialData,
  search,
}: UseGoHubPokemonListParams) => {
  const client = useApolloClient()
  useState(() => seedInitialPage(client, startPage, initialData))
  const [loadState, setLoadState] = useState<LoadState | null>(null)

  const firstPage = search === '' ? startPage : 1
  const { data, loading, error, fetchMore, refetch } = useGetGoPokemonListQuery(
    { variables: buildVariables(firstPage, search) },
  )

  const list = data?.getGoPokemonList
  const edges = list?.edges ?? EMPTY_EDGES
  const nextPage = firstPage + Math.ceil(edges.length / GO_HUB_PAGE_SIZE)
  const loadKey = `${nextPage}/${search}`
  const loadStatus = loadState?.key === loadKey ? loadState.status : null

  const loadMore = async () => {
    if (!list?.pageInfo.hasNextPage || loadStatus === 'loading') return

    setLoadState({ key: loadKey, status: 'loading' })
    try {
      await fetchMore({ variables: buildVariables(nextPage, search) })
    } catch {
      setLoadState({ key: loadKey, status: 'error' })
    }
  }

  const retry = () => {
    if (list) {
      loadMore()
      return
    }
    refetch().catch(() => undefined)
  }

  return {
    edges,
    totalCount: list?.totalCount ?? 0,
    hasNextPage: list?.pageInfo.hasNextPage ?? false,
    isLoading: loading && !list,
    isLoadingMore: loadStatus === 'loading',
    hasError: list ? loadStatus === 'error' : error !== undefined,
    loadMore,
    retry,
  }
}
