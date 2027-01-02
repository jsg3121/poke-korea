import { useEffect, useRef, useState } from 'react'
import { ApolloClient, useApolloClient } from '@apollo/client'

import {
  GetGoPokemonListDocument,
  useGetGoPokemonListQuery,
} from '~/graphql/gqlGenerated'
import {
  GetGoPokemonListQuery,
  GetGoPokemonListQueryVariables,
  PokemonType,
} from '~/graphql/typeGenerated'

import { GoHubPokemonEdges } from '../goHub.types'
import { GO_HUB_PAGE_SIZE } from '../utils/goHubPage.util'

const EMPTY_EDGES: GoHubPokemonEdges = []

interface UseGoHubPokemonListParams {
  startPage: number
  initialData: GetGoPokemonListQuery
  search: string
  types: Array<PokemonType>
}

interface LoadState {
  key: string
  status: 'loading' | 'error'
}

const buildVariables = (
  page: number,
  search: string,
  sortedTypes: Array<PokemonType>,
): GetGoPokemonListQueryVariables => ({
  input: {
    page,
    size: GO_HUB_PAGE_SIZE,
    ...(search !== '' && { search }),
    ...(sortedTypes.length > 0 && { types: sortedTypes }),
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
    variables: buildVariables(startPage, '', []),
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
 * @remarks
 * - 화면을 떠나면 이어 불러오던 요청을 취소한다. 쪽이 달라도 캐시 항목이 같아, 늦게 온 응답이 다음 화면의 목록에 섞인다.
 *
 * @param startPage - 처음 연 쪽. 검색·타입 필터 결과는 항상 1쪽부터 시작한다
 * @param initialData - 서버가 받은 startPage의 응답
 * @param search - 검색어. 빈 문자열이면 이름으로 거르지 않는다
 * @param types - 모두 가져야 하는 타입. 고른 순서가 달라도 같은 캐시를 쓴다
 */
export const useGoHubPokemonList = ({
  startPage,
  initialData,
  search,
  types,
}: UseGoHubPokemonListParams) => {
  const client = useApolloClient()
  useState(() => seedInitialPage(client, startPage, initialData))
  const [loadState, setLoadState] = useState<LoadState | null>(null)
  const abortControllerRef = useRef<AbortController | null>(null)

  useEffect(() => {
    const controller = new AbortController()
    abortControllerRef.current = controller

    return () => controller.abort()
  }, [])

  const sortedTypes = [...types].sort()
  const firstPage = search === '' && types.length === 0 ? startPage : 1
  const { data, loading, error, fetchMore, refetch } = useGetGoPokemonListQuery(
    { variables: buildVariables(firstPage, search, sortedTypes) },
  )

  const list = data?.getGoPokemonList
  const edges = list?.edges ?? EMPTY_EDGES
  const nextPage = firstPage + Math.ceil(edges.length / GO_HUB_PAGE_SIZE)
  const loadKey = `${nextPage}/${sortedTypes.join(',')}/${search}`
  const loadStatus = loadState?.key === loadKey ? loadState.status : null

  const loadMore = async () => {
    if (!list?.pageInfo.hasNextPage || loadStatus === 'loading') return

    const signal = abortControllerRef.current?.signal
    setLoadState({ key: loadKey, status: 'loading' })
    try {
      await fetchMore({
        variables: buildVariables(nextPage, search, sortedTypes),
        context: { fetchOptions: { signal } },
      })
    } catch {
      const failedState: LoadState | null = signal?.aborted
        ? null
        : { key: loadKey, status: 'error' }
      setLoadState((current) =>
        current?.key === loadKey ? failedState : current,
      )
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
