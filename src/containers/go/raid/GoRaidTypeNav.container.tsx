import { TYPE_ORDER } from '~/constants/typeEffectivenessChart'
import { PokemonType } from '~/graphql/typeGenerated'
import { parseTypeLabel } from '~/modules/typeParams.module'
import LinkButton from '~/components/button/LinkButton.component'
import GoRaidTypeLink from '~/components/go/shared/GoRaidTypeLink.component'
import { buildGoRaidPath, GO_PATH } from '~/containers/go/shared/goPath.module'

interface GoRaidTypeNavProps {
  pokemonType: PokemonType
}

const GoRaidTypeNav = ({ pokemonType }: GoRaidTypeNavProps) => {
  const otherTypes = TYPE_ORDER.map(parseTypeLabel)
    .filter((type) => type !== undefined)
    .filter((type) => type !== pokemonType)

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
      <ul className="mb-4 grid grid-cols-2 gap-2 desktop:grid-cols-6 desktop:gap-3">
        {otherTypes.map((type) => (
          <li key={type}>
            <GoRaidTypeLink type={type} href={buildGoRaidPath(type)} />
          </li>
        ))}
      </ul>
      <LinkButton href={GO_PATH} variant="secondary" fullWidth showArrow>
        포켓몬 GO 홈으로 이동
      </LinkButton>
    </nav>
  )
}

export default GoRaidTypeNav
