import { PokemonType } from '~/graphql/typeGenerated'
import LinkButton from '~/components/button/LinkButton.component'
import { GO_PATH } from '~/containers/go/shared/goPath.module'
import GoRaidTypeGrid from '~/containers/go/shared/GoRaidTypeGrid.container'

interface GoRaidTypeNavProps {
  pokemonType: PokemonType
}

const GoRaidTypeNav = ({ pokemonType }: GoRaidTypeNavProps) => {
  return (
    <nav
      aria-labelledby="go-raid-others"
      className="w-full pt-10 desktop:pt-14"
    >
      <h2
        id="go-raid-others"
        className="mb-4 text-xl font-semibold leading-tight text-primary-4 desktop:text-3xl"
      >
        다른 타입 레이드 티어 보기
      </h2>
      <div className="mb-4">
        <GoRaidTypeGrid excludedType={pokemonType} />
      </div>
      <LinkButton href={GO_PATH} variant="secondary" fullWidth showArrow>
        포켓몬 GO 홈으로 이동
      </LinkButton>
    </nav>
  )
}

export default GoRaidTypeNav
