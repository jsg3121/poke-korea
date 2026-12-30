import { TYPE_ORDER } from '~/constants/typeEffectivenessChart'
import { PokemonType } from '~/graphql/typeGenerated'
import { parseTypeLabel } from '~/modules/typeParams.module'
import GoRaidTypeLink from '~/components/go/shared/GoRaidTypeLink.component'

import { buildGoRaidPath } from './goPath.module'

interface GoRaidTypeGridProps {
  excludedType?: PokemonType
}

const GoRaidTypeGrid = ({ excludedType }: GoRaidTypeGridProps) => {
  const types = TYPE_ORDER.map(parseTypeLabel)
    .filter((type) => type !== undefined)
    .filter((type) => type !== excludedType)

  return (
    <ul className="grid grid-cols-2 gap-2 desktop:grid-cols-6 desktop:gap-3">
      {types.map((type) => (
        <li key={type}>
          <GoRaidTypeLink type={type} href={buildGoRaidPath(type)} />
        </li>
      ))}
    </ul>
  )
}

export default GoRaidTypeGrid
