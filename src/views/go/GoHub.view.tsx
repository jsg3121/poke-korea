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
        title="포켓몬고 레이드 티어와 추천 기술"
        description="타입별 레이드 티어를 확인하고, 포켓몬마다 최대 CP와 추천 노말 어택·스페셜 어택을 찾아보세요."
      />
      <GoHubRaidLinks />
      <GoHubPokemonList pokemonList={pokemonList} />
      <GoDataNotice sourceUpdatedAt={sourceUpdatedAt} />
    </section>
  )
}

export default GoHub
