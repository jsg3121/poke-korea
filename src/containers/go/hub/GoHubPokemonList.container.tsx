'use client'

import { useRef, useState } from 'react'

import PokeballIcon from '~/assets/icons/pokeball.svg'
import { GetGoPokemonListQuery, PokemonType } from '~/graphql/typeGenerated'
import { useDebounce } from '~/hooks/useDebounce'
import { useInfiniteScroll } from '~/hooks/useInfiniteScroll'
import Button from '~/components/button/Button.component'
import EmptyState from '~/components/emptyState/EmptyState.component'
import GoHubPagination from '~/components/go/hub/GoHubPagination.component'
import GoHubTypeFilter from '~/components/go/hub/GoHubTypeFilter.component'
import SearchInput from '~/components/input/SearchInput.component'

import GoHubPokemonGrid from './GoHubPokemonGrid.container'
import { useGoHubPokemonList } from './hooks/useGoHubPokemonList'
import { buildGoHubPath } from './utils/goHubPage.util'
import {
  GO_HUB_SEARCH_MAX_LENGTH,
  limitGoHubKeyword,
} from './utils/goHubSearch.util'
import { scrollToListStart } from './utils/scrollToListStart.util'

interface GoHubPokemonListProps {
  startPage: number
  initialData: GetGoPokemonListQuery
}

const GoHubPokemonList = ({
  startPage,
  initialData,
}: GoHubPokemonListProps) => {
  const [keyword, setKeyword] = useState('')
  const [search, debounceSearch] = useDebounce()
  const [types, setTypes] = useState<Array<PokemonType>>([])
  const filterBarRef = useRef<HTMLDivElement>(null)
  const listRef = useRef<HTMLDivElement>(null)
  const {
    edges,
    totalCount,
    hasNextPage,
    isLoading,
    isLoadingMore,
    hasError,
    loadMore,
    retry,
  } = useGoHubPokemonList({ startPage, initialData, search, types })
  const sentinelRef = useInfiniteScroll({
    hasNextPage,
    loadMore,
    rootMargin: '0px 0px 300px 0px',
    dependencies: [edges],
    enabled: !isLoadingMore && !hasError,
  })

  const hasTypes = types.length > 0
  const isFiltering = search !== '' || hasTypes
  const isEmpty = edges.length === 0 && !isLoading && !hasError
  const { totalPages } = initialData.getGoPokemonList

  const handleChangeKeyword = (value: string) => {
    const limitedKeyword = limitGoHubKeyword(value)
    setKeyword(limitedKeyword)
    debounceSearch(limitedKeyword.trim())
  }

  const handleChangeType = (type: PokemonType) => {
    setTypes(
      types.includes(type)
        ? types.filter((selected) => selected !== type)
        : [...types, type],
    )
    scrollToListStart(filterBarRef.current, listRef.current)
  }

  const handleClickReset = () => {
    setTypes([])
    scrollToListStart(filterBarRef.current, listRef.current)
  }

  return (
    <section
      aria-labelledby="go-hub-pokemon"
      className="w-full pt-10 desktop:pt-14"
    >
      <h2
        id="go-hub-pokemon"
        className="text-xl font-semibold leading-tight text-primary-4 desktop:text-3xl"
      >
        포켓몬별 추천 기술 찾기
      </h2>
      <div
        ref={filterBarRef}
        className="sticky top-12 z-30 -mx-4 flex flex-col gap-2 bg-primary-1 px-4 pb-3 pt-4 desktop:top-30"
      >
        <SearchInput
          label="포켓몬 이름으로 검색"
          placeholder="포켓몬 이름으로 검색하세요"
          value={keyword}
          onChange={handleChangeKeyword}
          maxLength={GO_HUB_SEARCH_MAX_LENGTH}
          autoComplete="off"
          spellCheck={false}
        />
        <GoHubTypeFilter
          selectedTypes={types}
          onChangeType={handleChangeType}
          onClickReset={handleClickReset}
        />
        <div className="flex items-baseline justify-between gap-2 text-sm text-primary-3">
          <p role="status">
            {isLoading && '포켓몬을 찾는 중'}
            {!isLoading && (edges.length > 0 || isEmpty) && (
              <>
                포켓몬{' '}
                <strong className="text-base font-semibold text-primary-4 desktop:text-lg">
                  {totalCount}
                </strong>
                마리
              </>
            )}
          </p>
          <p className="text-right">CP는 레벨 50 최대 CP예요</p>
        </div>
      </div>

      <div ref={listRef}>
        {isEmpty ? (
          <EmptyState
            title={
              hasTypes
                ? '조건에 맞는 포켓몬이 없어요'
                : '검색하신 이름의 포켓몬이 없어요'
            }
            description={
              hasTypes
                ? '타입이나 이름을 바꿔 보세요'
                : '다른 이름으로 다시 검색해 보세요'
            }
            icon={<PokeballIcon />}
          />
        ) : (
          <GoHubPokemonGrid
            edges={edges}
            isLoading={isLoading || isLoadingMore}
          />
        )}
      </div>

      {isLoadingMore && (
        <p role="status" className="sr-only">
          포켓몬을 더 불러오는 중
        </p>
      )}

      {hasError && (
        <div className="flex flex-col items-center gap-3 pt-8">
          <p role="alert" className="text-sm text-primary-4 desktop:text-base">
            포켓몬을 불러오지 못했어요
          </p>
          <Button variant="secondary" onClick={retry}>
            다시 시도
          </Button>
        </div>
      )}

      <div ref={sentinelRef} aria-hidden="true" />

      {!isFiltering && (
        <GoHubPagination
          previousHref={
            startPage > 1 ? buildGoHubPath(startPage - 1) : undefined
          }
          nextHref={
            startPage < totalPages ? buildGoHubPath(startPage + 1) : undefined
          }
        />
      )}
    </section>
  )
}

export default GoHubPokemonList
