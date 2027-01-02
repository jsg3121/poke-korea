import { ReactNode } from 'react'

import { GoPokemonFormFragment } from '~/graphql/typeGenerated'
import GoInfoCard from '~/components/go/pokemon/GoInfoCard.component'
import GoMoveTable from '~/components/go/pokemon/GoMoveTable.component'
import GoRaidRankList from '~/components/go/pokemon/GoRaidRankList.component'
import StatBar from '~/components/statBar/StatBar.component'
import { GO_RAID_RANK_LIMIT } from '~/containers/go/shared/go.constants'

import GoPokemonHero from './GoPokemonHero.container'
import GoPokemonShadow from './GoPokemonShadow.container'
import { getGoMoveRows } from './utils/goMoves.util'
import { toGoRaidRanks } from './utils/goRaidRanks.util'

interface GoPokemonFormProps {
  form: GoPokemonFormFragment
  isFirst: boolean
  formNav?: ReactNode
}

const GoPokemonForm = ({ form, isFirst, formNav }: GoPokemonFormProps) => {
  const nameId = `go-form-name-${form.id}`
  const titleTag = isFirst ? 'h2' : 'h3'
  const stats = [
    { label: '공격', value: form.attack },
    { label: '방어', value: form.defense },
    { label: '체력', value: form.stamina },
  ]

  return (
    <section
      id={`go-form-${form.id}`}
      aria-labelledby={nameId}
      className="flex w-full scroll-mt-16 flex-col gap-5 desktop:scroll-mt-32 desktop:gap-8"
    >
      <GoPokemonHero form={form} nameId={nameId} isFirst={isFirst} />
      {formNav}

      <div className="flex w-full flex-col gap-5 px-4 desktop:mx-auto desktop:max-w-7xl desktop:gap-8">
        <GoInfoCard
          titleId={`go-stats-${form.id}`}
          title="능력치"
          titleTag={titleTag}
        >
          <StatBar stats={stats} showTotal={false} animated={false} />
        </GoInfoCard>

        <div
          role="group"
          aria-label="배우는 기술"
          className="grid w-full grid-cols-1 gap-5 desktop:grid-cols-2 desktop:items-start desktop:gap-8"
        >
          <GoInfoCard
            titleId={`go-fast-moves-${form.id}`}
            title="노말 어택"
            titleTag={titleTag}
          >
            <GoMoveTable
              caption={`${form.name} 노말 어택 목록 (레이드·체육관 기준)`}
              moves={getGoMoveRows(
                form.moves.fastMoves,
                form.moves.legacyMoveIds,
              )}
            />
          </GoInfoCard>
          <GoInfoCard
            titleId={`go-charged-moves-${form.id}`}
            title="스페셜 어택"
            titleTag={titleTag}
          >
            <GoMoveTable
              caption={`${form.name} 스페셜 어택 목록 (레이드·체육관 기준)`}
              moves={getGoMoveRows(
                form.moves.chargedMoves,
                form.moves.legacyMoveIds,
              )}
            />
          </GoInfoCard>
        </div>

        <GoInfoCard
          titleId={`go-raid-${form.id}`}
          title="레이드 티어"
          titleTag={titleTag}
        >
          <GoRaidRankList
            ranks={toGoRaidRanks(form.raidRanks)}
            rankLimit={GO_RAID_RANK_LIMIT}
          />
        </GoInfoCard>

        {form.shadow && (
          <GoPokemonShadow
            form={form}
            shadow={form.shadow}
            titleTag={titleTag}
          />
        )}
      </div>
    </section>
  )
}

export default GoPokemonForm
