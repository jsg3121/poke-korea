'use client'

import { useState } from 'react'

import PokeballIcon from '~/assets/icons/pokeball.svg'
import EmptyState from '~/components/emptyState/EmptyState.component'
import GoHubPokemonItem from '~/components/go/hub/GoHubPokemonItem.component'
import SearchInput from '~/components/input/SearchInput.component'

import { buildGoPokemonPath } from '../shared/goPath.module'
import { GoHubPokemon } from './goHub.types'

interface GoHubPokemonListProps {
  pokemonList: ReadonlyArray<GoHubPokemon>
}

const GoHubPokemonList = ({ pokemonList }: GoHubPokemonListProps) => {
  const [keyword, setKeyword] = useState('')

  const query = keyword.trim().toLowerCase()
  const visiblePokemonList = pokemonList.filter(({ name }) =>
    name.toLowerCase().includes(query),
  )

  const handleChangeKeyword = (value: string) => {
    setKeyword(value)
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
      <div className="sticky top-12 z-30 -mx-4 flex flex-col gap-2 bg-primary-1 px-4 pb-3 pt-4 desktop:top-30">
        <SearchInput
          label="포켓몬 이름으로 검색"
          placeholder="포켓몬 이름으로 검색하세요"
          value={keyword}
          onChange={handleChangeKeyword}
          autoComplete="off"
          spellCheck={false}
        />
        <p role="status" className="text-sm text-primary-3">
          포켓몬{' '}
          <strong className="text-base font-semibold text-primary-4 desktop:text-lg">
            {visiblePokemonList.length}
          </strong>
          마리
        </p>
      </div>

      {visiblePokemonList.length > 0 ? (
        <ul className="grid grid-cols-2 gap-2 desktop:grid-cols-5 desktop:gap-3">
          {visiblePokemonList.map(({ number, name, imageCode }) => (
            <GoHubPokemonItem
              key={number}
              href={buildGoPokemonPath(number)}
              number={number}
              name={name}
              imageCode={imageCode}
            />
          ))}
        </ul>
      ) : (
        <EmptyState
          title="검색하신 이름의 포켓몬이 없어요"
          description="다른 이름으로 다시 검색해 보세요"
          icon={<PokeballIcon />}
        />
      )}
    </section>
  )
}

export default GoHubPokemonList
