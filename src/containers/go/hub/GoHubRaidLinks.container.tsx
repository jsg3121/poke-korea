import { TYPE_ORDER } from '~/constants/typeEffectivenessChart'
import { PokemonType } from '~/graphql/typeGenerated'
import {
  buildTypeSlug,
  getTypeLabel,
  parseTypeLabel,
} from '~/modules/typeParams.module'
import Image from '~/components/Image.component'
import IntentLink from '~/components/link/IntentLink.component'

import { buildGoRaidPath } from '../shared/goPath.module'

const RAID_TYPES: ReadonlyArray<PokemonType> = TYPE_ORDER.map((label) =>
  parseTypeLabel(label),
).filter((type): type is PokemonType => type !== undefined)

const GoHubRaidLinks = () => {
  return (
    <nav aria-labelledby="go-hub-raid" className="w-full">
      <h2
        id="go-hub-raid"
        className="mb-4 text-xl font-semibold leading-tight text-primary-4 desktop:text-3xl"
      >
        타입별 레이드 티어
      </h2>
      <ul className="grid grid-cols-2 gap-2 desktop:grid-cols-6 desktop:gap-3">
        {RAID_TYPES.map((type) => (
          <li key={type}>
            <IntentLink
              href={buildGoRaidPath(type)}
              aria-label={`${getTypeLabel(type)} 타입 레이드 티어 보기`}
              className="flex min-h-touch w-full min-w-0 items-center justify-between gap-2 whitespace-nowrap rounded-2xl border border-solid border-primary-3 px-3 py-2 text-base font-semibold text-primary-4 transition-colors hover:border-primary-4 hover:bg-primary-2 focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-primary-4"
            >
              <span className="flex items-center gap-2">
                <span className="block h-5 w-5 shrink-0 drop-shadow-[1px_2px_0px_var(--color-black-1)] desktop:h-6 desktop:w-6">
                  <Image
                    alt=""
                    aria-hidden="true"
                    src={`/assets/type/${buildTypeSlug(type)}.svg`}
                    width="100%"
                    height="100%"
                    imageSize={{ width: 24, height: 24 }}
                    loading="lazy"
                  />
                </span>
                {getTypeLabel(type)}
              </span>
              <span aria-hidden="true" className="text-primary-3">
                ›
              </span>
            </IntentLink>
          </li>
        ))}
      </ul>
    </nav>
  )
}

export default GoHubRaidLinks
