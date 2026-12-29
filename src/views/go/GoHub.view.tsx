import GoDataNotice from '~/components/go/shared/GoDataNotice.component'
import PageHeader from '~/components/pageHeader/PageHeader.component'
import { GoHubPokemon } from '~/containers/go/hub/goHub.types'
import GoHubPokemonList from '~/containers/go/hub/GoHubPokemonList.container'
import GoHubRaidLinks from '~/containers/go/hub/GoHubRaidLinks.container'

interface GoHubProps {
  pokemonList: ReadonlyArray<GoHubPokemon>
  sourceUpdatedAt: string
}

const GoHub = ({ pokemonList, sourceUpdatedAt }: GoHubProps) => {
  return (
    <section className="mx-auto w-full max-w-[1280px] px-4 pb-8">
      <PageHeader
        title="포켓몬 GO 레이드 티어와 추천 기술"
        description="타입별 레이드 티어를 확인하고, 포켓몬마다 어떤 노말 어택과 스페셜 어택이 좋은지 찾아보세요."
      />
      <GoHubRaidLinks />
      <GoHubPokemonList pokemonList={pokemonList} />
      <GoDataNotice sourceUpdatedAt={sourceUpdatedAt} />
    </section>
  )
}

export default GoHub
