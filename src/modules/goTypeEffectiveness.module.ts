import { PokemonTypes } from '~/types/pokemonTypes.types'
import {
  EffectivenessValue,
  TYPE_EFFECTIVENESS_CHART,
} from '~/constants/typeEffectivenessChart'
import { PokemonType } from '~/graphql/typeGenerated'

export type GoEffectivenessStep = -3 | -2 | -1 | 0 | 1 | 2

export interface GoEffectivenessEntry {
  type: PokemonType
  isMainSeriesImmune: boolean
}

export interface GoEffectivenessGroup {
  step: GoEffectivenessStep
  multiplier: number
  entries: Array<GoEffectivenessEntry>
}

// GO에는 면역이 없어 본편 0배를 반감 두 번으로 계산한다
const STEP_BY_VALUE: Record<EffectivenessValue, number> = {
  2: 1,
  1: 0,
  0.5: -1,
  0: -2,
}

const SUPER_EFFECTIVE_SCALAR = 1.6
const NOT_VERY_EFFECTIVE_SCALAR = 0.625

export const GO_MULTIPLIER_LABEL: Record<GoEffectivenessStep, string> = {
  2: '2.56배',
  1: '1.6배',
  0: '1배',
  [-1]: '0.625배',
  [-2]: '0.39배',
  [-3]: '0.24배',
}

const STEPS: ReadonlyArray<GoEffectivenessStep> = [2, 1, 0, -1, -2, -3]

const isGoEffectivenessStep = (value: number): value is GoEffectivenessStep =>
  STEPS.some((step) => step === value)

const toChartKey = (type: PokemonType): PokemonTypes => PokemonTypes[type]

const NATIONAL_ORDER: ReadonlyArray<string> = Object.keys(PokemonTypes)

const ALL_TYPES = Object.values(PokemonType).sort(
  (a, b) => NATIONAL_ORDER.indexOf(a) - NATIONAL_ORDER.indexOf(b),
)

export const toGoMultiplier = (step: GoEffectivenessStep): number =>
  step >= 0
    ? SUPER_EFFECTIVE_SCALAR ** step
    : NOT_VERY_EFFECTIVE_SCALAR ** -step

const getStep = (
  attack: PokemonType,
  defenses: ReadonlyArray<PokemonType>,
): GoEffectivenessStep => {
  const sum = defenses.reduce(
    (acc, defense) =>
      acc +
      STEP_BY_VALUE[
        TYPE_EFFECTIVENESS_CHART[toChartKey(attack)][toChartKey(defense)]
      ],
    0,
  )
  // 공격 타입 하나에 면역인 방어 타입은 최대 하나라 −3 아래로 내려가지 않는다
  return isGoEffectivenessStep(sum) ? sum : 0
}

const isImmune = (
  attack: PokemonType,
  defenses: ReadonlyArray<PokemonType>,
): boolean =>
  defenses.some(
    (defense) =>
      TYPE_EFFECTIVENESS_CHART[toChartKey(attack)][toChartKey(defense)] === 0,
  )

const groupByStep = (
  pairs: Array<{ step: GoEffectivenessStep } & GoEffectivenessEntry>,
): Array<GoEffectivenessGroup> =>
  STEPS.filter((step) => step !== 0)
    .map((step) => ({
      step,
      multiplier: toGoMultiplier(step),
      entries: pairs
        .filter((pair) => pair.step === step)
        .map(({ type, isMainSeriesImmune }) => ({ type, isMainSeriesImmune })),
    }))
    .filter((group) => group.entries.length > 0)

export const calculateGoDefense = (
  defenses: ReadonlyArray<PokemonType>,
): Array<GoEffectivenessGroup> =>
  groupByStep(
    ALL_TYPES.map((attack) => ({
      type: attack,
      step: getStep(attack, defenses),
      isMainSeriesImmune: isImmune(attack, defenses),
    })),
  )

export const calculateGoAttack = (
  attack: PokemonType,
): Array<GoEffectivenessGroup> =>
  groupByStep(
    ALL_TYPES.map((defense) => ({
      type: defense,
      step: getStep(attack, [defense]),
      isMainSeriesImmune: isImmune(attack, [defense]),
    })),
  )
