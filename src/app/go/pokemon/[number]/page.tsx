import { Metadata } from 'next'
import { notFound } from 'next/navigation'

import GoPokemonPageShell from './_components/GoPokemonPageShell'
import { fetchGoPokemon } from './_fetch/goPokemon.fetch'
import { fetchGoRaidCounters } from './_fetch/goRaidCounters.fetch'
import { generateGoPokemonMetadata } from './_metadata/goPokemonMetadata'

interface GoPokemonPageProps {
  params: Promise<{ number: string }>
}

export const generateMetadata = async ({
  params,
}: GoPokemonPageProps): Promise<Metadata> => {
  const { number } = await params
  const pokemon = await fetchGoPokemon(number)

  if (!pokemon) {
    return { title: '포켓몬을 찾을 수 없습니다' }
  }

  return generateGoPokemonMetadata(pokemon.items, pokemon.items[0])
}

const GoPokemonPage = async ({ params }: GoPokemonPageProps) => {
  const { number } = await params
  const pokemon = await fetchGoPokemon(number)

  if (!pokemon) {
    notFound()
  }

  const { items, sourceUpdatedAt } = pokemon
  const [activeItem] = items
  const raidCounters = await fetchGoRaidCounters(activeItem.form.id)

  return (
    <GoPokemonPageShell
      items={items}
      activeItem={activeItem}
      raidCounters={raidCounters}
      sourceUpdatedAt={sourceUpdatedAt}
    />
  )
}

export default GoPokemonPage
