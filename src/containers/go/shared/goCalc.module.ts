/** 서버 컴포넌트에서만 import한다 — goData.module의 전체 JSON을 함께 불러온다. */
import { PokemonType } from '~/graphql/typeGenerated'

import { GO_SHADOW_ATTACK, GO_SHADOW_DEFENSE } from './go.constants'
import { getGoForms, getGoMove } from './goData.module'
import { GoForm, GoMove, GoRaidAttacker } from './goPokemon.types'
import { hasWeakTarget } from './goWeakTarget.module'

interface ScoredAttacker {
  attacker: Omit<GoRaidAttacker, 'percent'>
  score: number
}

const CP_MULTIPLIER = { 40: 0.7903, 50: 0.8403 } as const

const MAX_IV = 15

const STAB_BONUS = 1.2

const SUPER_EFFECTIVE = 1.6

const RAID_BOSS_DEFENSE = 180

const raidAttackersByType = new Map<
  PokemonType,
  ReadonlyArray<GoRaidAttacker>
>()

/** 개체값 15/15/15일 때의 최대 CP를 계산한다. */
export const calculateGoMaxCp = (form: GoForm, level: 40 | 50): number =>
  Math.floor(
    ((form.attack + MAX_IV) *
      Math.sqrt(form.defense + MAX_IV) *
      Math.sqrt(form.stamina + MAX_IV) *
      CP_MULTIPLIER[level] ** 2) /
      10,
  )

/** 노말 타입이 약점인 타입은 없어서 노말 순위에는 상성 배율을 곱하지 않는다. */
const getEffectiveness = (
  moveType: PokemonType,
  rankingType: PokemonType,
): number =>
  moveType === rankingType && hasWeakTarget(rankingType) ? SUPER_EFFECTIVE : 1

const getMoveDamage = (
  move: GoMove,
  form: GoForm,
  rankingType: PokemonType,
): number =>
  move.power *
  (form.types.includes(move.type) ? STAB_BONUS : 1) *
  getEffectiveness(move.type, rankingType)

const getBestAttacker = (
  form: GoForm,
  isShadow: boolean,
  type: PokemonType,
): ScoredAttacker | null => {
  const moveSet = isShadow ? form.shadow : form
  if (!moveSet) return null

  const multiplier = CP_MULTIPLIER[40]
  const attack =
    (form.attack + MAX_IV) * multiplier * (isShadow ? GO_SHADOW_ATTACK : 1)
  const defense =
    (form.defense + MAX_IV) * multiplier * (isShadow ? GO_SHADOW_DEFENSE : 1)
  const hp = Math.floor((form.stamina + MAX_IV) * multiplier)
  const bulk = (hp * defense) ** (1 / 4)

  const fastMoves = moveSet.fastMoves
    .map(getGoMove)
    .filter((move) => move.energy > 0)
  const chargedMoves = moveSet.chargedMoves
    .map(getGoMove)
    .filter((move) => move.energy > 0 && move.type === type)

  let best: ScoredAttacker | null = null
  for (const chargedMove of chargedMoves) {
    for (const fastMove of fastMoves) {
      const fastCount = chargedMove.energy / fastMove.energy
      const damage =
        fastCount * getMoveDamage(fastMove, form, type) +
        getMoveDamage(chargedMove, form, type)
      const seconds =
        (fastCount * fastMove.durationMs + chargedMove.durationMs) / 1000
      const dps = ((damage / seconds) * 0.5 * attack) / RAID_BOSS_DEFENSE
      const score = dps * bulk

      if (best === null || score > best.score) {
        best = {
          attacker: { form, isShadow, fastMove, chargedMove, dps },
          score,
        }
      }
    }
  }
  return best
}

const rankRaidAttackers = (
  type: PokemonType,
): ReadonlyArray<GoRaidAttacker> => {
  const scored = getGoForms()
    .flatMap((form) => [
      getBestAttacker(form, false, type),
      getBestAttacker(form, true, type),
    ])
    .filter((item) => item !== null)
    .sort((a, b) => b.score - a.score)

  return scored.map(({ attacker, score }) => ({
    ...attacker,
    percent: (score / scored[0].score) * 100,
  }))
}

/**
 * 타입별 레이드 공격 순위를 돌려준다. 타입마다 한 번만 계산한다.
 *
 * @param type - 순위를 매길 스페셜 어택의 타입
 * @returns 점수 내림차순 전체 순위. 폼과 그림자마다 가장 좋은 기술 조합 하나
 */
export const getRaidAttackers = (
  type: PokemonType,
): ReadonlyArray<GoRaidAttacker> => {
  const cached = raidAttackersByType.get(type)
  if (cached) return cached

  const attackers = rankRaidAttackers(type)
  raidAttackersByType.set(type, attackers)
  return attackers
}
