import { PokemonType } from '~/graphql/typeGenerated'
import { getTypeLabel } from '~/modules/typeParams.module'
import { GoRaidEntry } from '~/components/go/raid/goRaidEntry.types'
import GoRaidFormula from '~/components/go/raid/GoRaidFormula.component'
import GoDataNotice from '~/components/go/shared/GoDataNotice.component'
import GoRaidRanking from '~/containers/go/raid/GoRaidRanking.container'
import GoRaidSummary from '~/containers/go/raid/GoRaidSummary.container'
import GoRaidTypeNav from '~/containers/go/raid/GoRaidTypeNav.container'

const SUMMARY_COUNT = 3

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
  const hasWeakTarget = pokemonType !== PokemonType.NORMAL

  return (
    <section className="mx-auto w-full max-w-[1280px] px-4 pb-20 pt-6 desktop:pb-10 desktop:pt-8">
      <GoRaidSummary
        typeLabel={typeLabel}
        hasWeakTarget={hasWeakTarget}
        topEntries={entries.slice(0, SUMMARY_COUNT)}
      />
      <GoRaidRanking
        key={pokemonType}
        typeLabel={typeLabel}
        entries={entries}
      />
      <GoRaidFormula typeLabel={typeLabel} hasWeakTarget={hasWeakTarget} />
      <GoRaidTypeNav pokemonType={pokemonType} />
      <GoDataNotice sourceUpdatedAt={sourceUpdatedAt} />
    </section>
  )
}

export default GoRaidAttackers
