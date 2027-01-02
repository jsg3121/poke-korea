import { PokemonType } from '~/graphql/typeGenerated'
import { getTypeLabel } from '~/modules/typeParams.module'
import GoRaidFormula from '~/components/go/raid/GoRaidFormula.component'
import GoDataNotice from '~/components/go/shared/GoDataNotice.component'
import { GoRaidEntry } from '~/components/go/shared/goRaidEntry.types'
import GoRaidRanking from '~/containers/go/raid/GoRaidRanking.container'
import GoRaidSummary from '~/containers/go/raid/GoRaidSummary.container'
import GoRaidTypeNav from '~/containers/go/raid/GoRaidTypeNav.container'
import { GO_RAID_TOP_COUNT } from '~/containers/go/raid/modules/goRaidText.module'
import { hasWeakTarget } from '~/containers/go/shared/goWeakTarget.module'

interface GoRaidAttackersProps {
  pokemonType: PokemonType
  entries: ReadonlyArray<GoRaidEntry>
  sourceUpdatedAt: string
}

const GoRaidAttackers = ({
  pokemonType,
  entries,
  sourceUpdatedAt,
}: GoRaidAttackersProps) => {
  const typeLabel = getTypeLabel(pokemonType)

  return (
    <section className="mx-auto w-full max-w-[1280px] px-4 pb-8">
      <GoRaidSummary
        typeLabel={typeLabel}
        hasWeakTarget={hasWeakTarget(pokemonType)}
        topEntries={entries.slice(0, GO_RAID_TOP_COUNT)}
      />
      <GoRaidRanking
        key={pokemonType}
        typeLabel={typeLabel}
        entries={entries}
      />
      <GoRaidFormula
        typeLabel={typeLabel}
        hasWeakTarget={hasWeakTarget(pokemonType)}
      />
      <GoRaidTypeNav pokemonType={pokemonType} />
      <GoDataNotice sourceUpdatedAt={sourceUpdatedAt} />
    </section>
  )
}

export default GoRaidAttackers
