import {
  GoMoveSetFragment,
  GoPokemonFormFragment,
} from '~/graphql/typeGenerated'
import GoRaidRankList from '~/components/go/pokemon/GoRaidRankList.component'
import {
  GO_RAID_RANK_LIMIT,
  GO_SHADOW_ATTACK,
  GO_SHADOW_DEFENSE,
} from '~/containers/go/shared/go.constants'

import { getShadowMoveDifferences } from './utils/goMoves.util'
import { toGoRaidRanks } from './utils/goRaidRanks.util'

const HEADING_CLASS = 'mb-2 text-base font-semibold text-primary-1'

const TEXT_CLASS = 'text-base leading-relaxed text-primary-1'

interface GoPokemonShadowProps {
  form: GoPokemonFormFragment
  shadow: GoMoveSetFragment
}

const GoPokemonShadow = ({ form, shadow }: GoPokemonShadowProps) => {
  const headingId = `go-shadow-${form.id}`
  const moveDifferences = getShadowMoveDifferences(form.moves, shadow)
  const battleStats = [
    { label: '공격', base: form.attack, multiplier: GO_SHADOW_ATTACK },
    { label: '방어', base: form.defense, multiplier: GO_SHADOW_DEFENSE },
  ]

  return (
    <section
      aria-labelledby={headingId}
      className="flex flex-col gap-5 rounded-xl border border-solid border-primary-2 bg-white-1 p-3 desktop:p-5"
    >
      <h3
        id={headingId}
        className="text-lg font-bold leading-tight text-primary-1 desktop:text-xl"
      >
        그림자 {form.name}
      </h3>

      <div>
        <h4 className={HEADING_CLASS}>그림자 능력치</h4>
        <p className={TEXT_CLASS}>
          최대 CP와 능력치는 일반과 같아요. 배틀에서는 공격이 {GO_SHADOW_ATTACK}
          배, 방어가 {GO_SHADOW_DEFENSE.toFixed(2)}배로 적용돼요.
        </p>
        <dl className="mt-2 grid grid-cols-2 gap-2">
          {battleStats.map(({ label, base, multiplier }) => (
            <div
              key={label}
              className="rounded-xl bg-primary-4 px-3 py-2 text-center text-primary-1"
            >
              <dt className="text-xs desktop:text-sm">배틀 적용 {label}</dt>
              <dd className="m-0 text-lg font-bold">
                {Math.round(base * multiplier)}
                <span className="ml-1 text-xs font-normal">(일반 {base})</span>
              </dd>
            </div>
          ))}
        </dl>
      </div>

      <div>
        <h4 className={HEADING_CLASS}>그림자 기술</h4>
        <ul className="flex list-disc flex-col gap-1 pl-5">
          {moveDifferences.length === 0 && (
            <li className={TEXT_CLASS}>일반과 배우는 기술이 같아요.</li>
          )}
          {moveDifferences.map(({ label, moveNames }) => (
            <li key={label} className={TEXT_CLASS}>
              <b>{label}</b>: {moveNames.join(', ')}
            </li>
          ))}
          <li className={TEXT_CLASS}>
            <b>화풀이</b>: 그림자 포켓몬 전용 스페셜 어택이에요.
          </li>
          <li className={TEXT_CLASS}>
            <b>은혜갚기</b>: 그림자 포켓몬을 정화하면 배우는 스페셜 어택이에요.
          </li>
        </ul>
      </div>

      <div>
        <h4 className={HEADING_CLASS}>그림자 레이드 티어</h4>
        <GoRaidRankList
          ranks={toGoRaidRanks(form.shadowRaidRanks)}
          rankLimit={GO_RAID_RANK_LIMIT}
        />
      </div>
    </section>
  )
}

export default GoPokemonShadow
