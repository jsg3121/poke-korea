import { PokemonTypes } from '~/types/pokemonTypes.types'
import {
  TYPE_EFFECTIVENESS_CHART,
  TYPE_ORDER,
} from '~/constants/typeEffectivenessChart'
import { PokemonType } from '~/graphql/typeGenerated'
import {
  calculateGoAttack,
  calculateGoDefense,
  GoEffectivenessGroup,
  GoEffectivenessStep,
} from '~/modules/goTypeEffectiveness.module'
import { getTypeLabel, parseTypeLabel } from '~/modules/typeParams.module'

export interface GoTypeCombo {
  partner: PokemonType
  attackers: Array<PokemonType>
  reason?: string
}

export interface GoTypeFaqItem {
  question: string
  answer: string
}

export interface GoTypeDetailContent {
  defense: Array<GoEffectivenessGroup>
  attack: Array<GoEffectivenessGroup>
  summary: string
  doubleWeakCombos: Array<GoTypeCombo>
  quarterResistCombos: Array<GoTypeCombo>
  defenseImmuneTypes: Array<PokemonType>
  attackImmuneTypes: Array<PokemonType>
  faq: Array<GoTypeFaqItem>
}

const TYPE_LINK_ORDER: ReadonlyArray<PokemonType> = TYPE_ORDER.map((label) =>
  parseTypeLabel(label),
).filter((type): type is PokemonType => Boolean(type))

const joinLabels = (types: ReadonlyArray<PokemonType>): string =>
  types.map(getTypeLabel).join('·')

const typesAtStep = (
  groups: ReadonlyArray<GoEffectivenessGroup>,
  step: GoEffectivenessStep,
): Array<PokemonType> =>
  groups
    .find((group) => group.step === step)
    ?.entries.map((entry) => entry.type) ?? []

const immuneTypes = (
  groups: ReadonlyArray<GoEffectivenessGroup>,
): Array<PokemonType> =>
  groups.flatMap((group) =>
    group.entries
      .filter((entry) => entry.isMainSeriesImmune)
      .map((entry) => entry.type),
  )

const chartValue = (attack: PokemonType, defense: PokemonType) =>
  TYPE_EFFECTIVENESS_CHART[PokemonTypes[attack]][PokemonTypes[defense]]

// 0.24배는 무효 한 타입과 반감 한 타입이 겹칠 때만 나온다
const buildQuarterResistReason = (
  defenses: ReadonlyArray<PokemonType>,
  attacker: PokemonType,
): string | undefined => {
  const immune = defenses.find((type) => chartValue(attacker, type) === 0)
  const resist = defenses.find((type) => chartValue(attacker, type) === 0.5)
  if (!immune || !resist) return undefined
  return `${getTypeLabel(immune)} 타입이 ${getTypeLabel(attacker)} 공격을 무효로 막고, ${getTypeLabel(resist)} 타입이 반감해요.`
}

const buildCombos = (
  pokemonType: PokemonType,
  step: GoEffectivenessStep,
): Array<GoTypeCombo> =>
  TYPE_LINK_ORDER.filter((partner) => partner !== pokemonType)
    .map((partner) => {
      const defenses = [pokemonType, partner]
      const attackers = typesAtStep(calculateGoDefense(defenses), step)
      const reasons =
        step === -3
          ? attackers
              .map((attacker) => buildQuarterResistReason(defenses, attacker))
              .filter((reason): reason is string => Boolean(reason))
          : []
      return {
        partner,
        attackers,
        reason: reasons.length > 0 ? reasons.join(' ') : undefined,
      }
    })
    .filter((combo) => combo.attackers.length > 0)

const buildSummary = (
  label: string,
  defense: ReadonlyArray<GoEffectivenessGroup>,
  hasDoubleWeak: boolean,
): string => {
  const weak = typesAtStep(defense, 1)
  const resist = typesAtStep(defense, -1)
  const immune = typesAtStep(defense, -2)

  const sentences = [
    `포켓몬고(포고)에서 ${label} 타입은 ${joinLabels(weak)} 공격에 약해 1.6배 데미지를 받아요.`,
  ]
  if (resist.length > 0) {
    sentences.push(`${joinLabels(resist)} 공격은 0.625배로 줄여 받아요.`)
  }
  if (immune.length > 0) {
    sentences.push(
      `본편에서 통하지 않는 ${joinLabels(immune)} 공격도 0.39배로 들어와요.`,
    )
  }
  if (hasDoubleWeak) {
    sentences.push('약점이 겹친 복합 타입은 2.56배예요(본편은 4배).')
  }
  return sentences.join(' ')
}

const buildFaq = ({
  label,
  defense,
  defenseImmuneTypes,
  attackImmuneTypes,
  doubleWeakCombos,
}: {
  label: string
  defense: ReadonlyArray<GoEffectivenessGroup>
  defenseImmuneTypes: ReadonlyArray<PokemonType>
  attackImmuneTypes: ReadonlyArray<PokemonType>
  doubleWeakCombos: ReadonlyArray<GoTypeCombo>
}): Array<GoTypeFaqItem> => {
  const weak = typesAtStep(defense, 1)

  const immunityParts: Array<string> = []
  if (defenseImmuneTypes.length > 0) {
    immunityParts.push(
      `본편에서 ${label} 타입에 통하지 않는 ${joinLabels(defenseImmuneTypes)} 공격도 0.39배(정확히 0.390625배)로 들어가요.`,
    )
  }
  if (attackImmuneTypes.length > 0) {
    immunityParts.push(
      `${label} 타입 공격도 본편에서 막히는 ${joinLabels(attackImmuneTypes)} 타입에 0.39배로 들어가요.`,
    )
  }
  const immunityAnswer =
    immunityParts.length > 0
      ? `없어요. ${immunityParts.join(' ')}`
      : `없어요. ${label} 타입은 본편에서도 무효 관계가 없어서, 포켓몬고에서 달라지는 건 배율 크기뿐이에요.`

  const firstCombo = doubleWeakCombos[0]
  const doubleWeakAnswer = firstCombo
    ? `두 타입이 모두 약한 공격은 2.56배예요(본편은 4배). 예를 들어 ${label}/${getTypeLabel(firstCombo.partner)} 타입은 ${joinLabels(firstCombo.attackers)} 공격에 2.56배를 받아요.`
    : `${label} 타입과 약점이 겹치는 조합이 없어서, 복합 타입이어도 가장 큰 배율은 1.6배예요.`

  return [
    {
      question: `포켓몬고에서 ${label} 타입 약점은 무엇인가요?`,
      answer: `${joinLabels(weak)} 타입 공격에 1.6배 데미지를 받아요. 본편의 2배보다 배율 차이가 작아요.`,
    },
    {
      question: `포켓몬고에도 ${label} 타입에 효과가 없는 공격이 있나요?`,
      answer: immunityAnswer,
    },
    {
      question: `포켓몬고에서 ${label} 타입 복합 포켓몬의 이중 약점은 몇 배인가요?`,
      answer: doubleWeakAnswer,
    },
  ]
}

export const buildGoTypeDetailContent = (
  pokemonType: PokemonType,
): GoTypeDetailContent => {
  const label = getTypeLabel(pokemonType)
  const defense = calculateGoDefense([pokemonType])
  const attack = calculateGoAttack(pokemonType)
  const doubleWeakCombos = buildCombos(pokemonType, 2)
  const quarterResistCombos = buildCombos(pokemonType, -3)
  const defenseImmuneTypes = immuneTypes(defense)
  const attackImmuneTypes = immuneTypes(attack)

  return {
    defense,
    attack,
    summary: buildSummary(label, defense, doubleWeakCombos.length > 0),
    doubleWeakCombos,
    quarterResistCombos,
    defenseImmuneTypes,
    attackImmuneTypes,
    faq: buildFaq({
      label,
      defense,
      defenseImmuneTypes,
      attackImmuneTypes,
      doubleWeakCombos,
    }),
  }
}
