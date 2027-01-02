import GoCatchCpCard from '~/components/go/pokemon/GoCatchCpCard.component'
import GoInfoCard from '~/components/go/pokemon/GoInfoCard.component'
import GoMoveTable from '~/components/go/pokemon/GoMoveTable.component'
import GoRaidRankList from '~/components/go/pokemon/GoRaidRankList.component'
import { GoRaidEntry } from '~/components/go/shared/goRaidEntry.types'
import StatBar from '~/components/statBar/StatBar.component'
import { GO_RAID_RANK_LIMIT } from '~/containers/go/shared/go.constants'

import GoPokemonShadow from './GoPokemonShadow.container'
import GoRaidCounters from './GoRaidCounters.container'
import { toGoCatchCpInfo } from './utils/goCatchCp.util'
import { GoFormItem } from './utils/goFormItems.util'
import { getGoMoveRows } from './utils/goMoves.util'
import { toGoRaidRanks } from './utils/goRaidRanks.util'

interface GoPokemonFormProps {
  item: GoFormItem
  raidCounters: ReadonlyArray<GoRaidEntry>
}

const GoPokemonForm = ({ item, raidCounters }: GoPokemonFormProps) => {
  const { name, form, moves, raidRanks, isShadow } = item
  const stats = [
    { label: '공격', value: form.attack },
    { label: '방어', value: form.defense },
    { label: '체력', value: form.stamina },
  ]
  const catchCp = toGoCatchCpInfo(form, isShadow)

  return (
    <div className="flex w-full flex-col gap-5 px-4 desktop:mx-auto desktop:max-w-7xl desktop:gap-8">
      <GoInfoCard titleId="go-stats" title="능력치">
        <StatBar stats={stats} showTotal={false} animated={false} />
        {isShadow && <GoPokemonShadow form={form} />}
      </GoInfoCard>

      {catchCp !== null && (
        <GoCatchCpCard catchCp={catchCp} isShadow={isShadow} />
      )}

      <div
        role="group"
        aria-label="배우는 기술"
        className="grid w-full grid-cols-1 gap-5 desktop:grid-cols-2 desktop:items-start desktop:gap-8"
      >
        <GoInfoCard titleId="go-fast-moves" title="노말 어택">
          <GoMoveTable
            caption={`${name} 노말 어택 목록 (레이드·체육관 기준)`}
            moves={getGoMoveRows(moves.fastMoves, moves.legacyMoveIds)}
          />
        </GoInfoCard>
        <GoInfoCard titleId="go-charged-moves" title="스페셜 어택">
          <GoMoveTable
            caption={`${name} 스페셜 어택 목록 (레이드·체육관 기준)`}
            moves={getGoMoveRows(moves.chargedMoves, moves.legacyMoveIds)}
          />
          {isShadow && (
            <ul className="mt-4 flex list-disc flex-col gap-1 pl-5 text-base leading-relaxed text-primary-1">
              <li>
                <b>화풀이</b>: 그림자 포켓몬 전용 스페셜 어택이에요.
              </li>
              <li>
                <b>은혜갚기</b>: 그림자 포켓몬을 정화하면 배우는 스페셜
                어택이에요.
              </li>
            </ul>
          )}
        </GoInfoCard>
      </div>

      <GoInfoCard titleId="go-raid" title="레이드 티어">
        <GoRaidRankList
          ranks={toGoRaidRanks(raidRanks)}
          rankLimit={GO_RAID_RANK_LIMIT}
        />
      </GoInfoCard>

      {raidCounters.length > 0 && (
        <GoRaidCounters
          name={name}
          counters={raidCounters}
          isShadow={isShadow}
        />
      )}
    </div>
  )
}

export default GoPokemonForm
