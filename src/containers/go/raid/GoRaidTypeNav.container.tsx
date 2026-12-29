import { TYPE_ORDER } from '~/constants/typeEffectivenessChart'
import { PokemonType } from '~/graphql/typeGenerated'
import {
  buildTypeSlug,
  getTypeLabel,
  parseTypeLabel,
} from '~/modules/typeParams.module'
import LinkButton from '~/components/button/LinkButton.component'
import Image from '~/components/Image.component'
import IntentLink from '~/components/link/IntentLink.component'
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
            <IntentLink
              href={buildGoRaidPath(type)}
              aria-label={`${getTypeLabel(type)} 타입 레이드 티어 보기`}
              className="flex min-h-touch w-full min-w-0 items-center gap-2 whitespace-nowrap rounded-2xl border border-solid border-primary-3 px-3 py-2 text-base font-semibold text-primary-4 transition-colors hover:border-primary-4 hover:bg-primary-2 focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-primary-4"
            >
              <span className="block h-5 w-5 shrink-0 drop-shadow-[1px_2px_0px_var(--color-black-1)] desktop:h-6 desktop:w-6">
                <Image
                  alt=""
                  aria-hidden="true"
                  src={`/assets/type/${buildTypeSlug(type)}.svg`}
                  width="100%"
                  height="100%"
                  imageSize={{ width: 24, height: 24 }}
                />
              </span>
              {getTypeLabel(type)}
            </IntentLink>
          </li>
        ))}
      </ul>
      <LinkButton href={GO_PATH} variant="secondary" fullWidth showArrow>
        포켓몬 GO 메인으로 이동
      </LinkButton>
    </nav>
  )
}

export default GoRaidTypeNav
