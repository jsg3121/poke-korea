import { PokemonInfoFragment, PokemonType } from '~/graphql/typeGenerated'
import TypeDetailBanner from '~/components/adSlot/TypeDetailBanner.component'
import TypeDetailChampions from '~/containers/typeEffectivenessDetail/TypeDetailChampions.container'
import TypeDetailCombo from '~/containers/typeEffectivenessDetail/TypeDetailCombo.container'
import TypeDetailFaq from '~/containers/typeEffectivenessDetail/TypeDetailFaq.container'
import TypeDetailGameTabs from '~/containers/typeEffectivenessDetail/TypeDetailGameTabs.container'
import TypeDetailGo from '~/containers/typeEffectivenessDetail/TypeDetailGo.container'
import TypeDetailMatchup from '~/containers/typeEffectivenessDetail/TypeDetailMatchup.container'
import TypeDetailNav from '~/containers/typeEffectivenessDetail/TypeDetailNav.container'
import TypeDetailPokemon from '~/containers/typeEffectivenessDetail/TypeDetailPokemon.container'
import TypeDetailSummary from '~/containers/typeEffectivenessDetail/TypeDetailSummary.container'
import { ChampionsTypeEntry } from '~/app/type-effectiveness/[type]/_fetch/typeDetail.fetch'

interface TypeEffectivenessDetailProps {
  pokemonType: PokemonType
  pokemons: Array<PokemonInfoFragment>
  goPokemons: Array<PokemonInfoFragment>
  pokemonTotalCount: number
  champions: Array<ChampionsTypeEntry>
}

const TypeEffectivenessDetail = ({
  pokemonType,
  pokemons,
  goPokemons,
  pokemonTotalCount,
  champions,
}: TypeEffectivenessDetailProps) => {
  return (
    <section className="mx-auto w-full max-w-[1280px] px-4 pb-20 pt-6 desktop:pb-10 desktop:pt-8">
      <TypeDetailSummary pokemonType={pokemonType} />
      <TypeDetailGameTabs
        mainSeries={<TypeDetailMatchup pokemonType={pokemonType} />}
        go={<TypeDetailGo pokemonType={pokemonType} pokemons={goPokemons} />}
      />
      <TypeDetailBanner />
      <TypeDetailCombo pokemonType={pokemonType} />
      <TypeDetailPokemon
        pokemonType={pokemonType}
        pokemons={pokemons}
        totalCount={pokemonTotalCount}
      />
      <TypeDetailChampions pokemonType={pokemonType} entries={champions} />
      <TypeDetailFaq pokemonType={pokemonType} />
      <TypeDetailNav pokemonType={pokemonType} />
    </section>
  )
}

export default TypeEffectivenessDetail
