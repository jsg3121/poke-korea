import { Metadata } from 'next'
import { notFound, permanentRedirect, RedirectType } from 'next/navigation'

import GoPokemonPageShell from '../_components/GoPokemonPageShell'
import { fetchGoPokemon } from '../_fetch/goPokemon.fetch'
import { fetchGoRaidCounters } from '../_fetch/goRaidCounters.fetch'
import { generateGoPokemonMetadata } from '../_metadata/goPokemonMetadata'

interface GoPokemonFormPageProps {
  params: Promise<{ number: string; form: string }>
}

export const generateMetadata = async ({
  params,
}: GoPokemonFormPageProps): Promise<Metadata> => {
  const { number, form } = await params
  const pokemon = await fetchGoPokemon(number)
  const activeItem = pokemon?.items.find(({ slug }) => slug === form)

  if (!pokemon || !activeItem) {
    return { title: '포켓몬을 찾을 수 없습니다' }
  }

  return generateGoPokemonMetadata(pokemon.items, activeItem)
}

const GoPokemonFormPage = async ({ params }: GoPokemonFormPageProps) => {
  const { number, form } = await params
  const pokemon = await fetchGoPokemon(number)
  const activeItem = pokemon?.items.find(({ slug }) => slug === form)

  if (!pokemon || !activeItem) {
    notFound()
  }

  const { items, sourceUpdatedAt } = pokemon

  if (activeItem.slug === items[0].slug) {
    permanentRedirect(activeItem.path, RedirectType.replace)
  }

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

export default GoPokemonFormPage
