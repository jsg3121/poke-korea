import { TYPE_ORDER } from '~/constants/typeEffectivenessChart'
import { PokemonType } from '~/graphql/typeGenerated'
import { parseTypeLabel } from '~/modules/typeParams.module'
import GoRaidTypeLink from '~/components/go/shared/GoRaidTypeLink.component'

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
            <GoRaidTypeLink type={type} href={buildGoRaidPath(type)} />
          </li>
        ))}
      </ul>
    </nav>
  )
}

export default GoHubRaidLinks
