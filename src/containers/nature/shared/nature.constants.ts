import type { PokemonStats } from '~/graphql/typeGenerated'

export type NatureStatKey = Exclude<
  keyof PokemonStats,
  '__typename' | 'total' | 'hp'
>

export type NatureKey =
  | 'hardy'
  | 'lonely'
  | 'adamant'
  | 'naughty'
  | 'brave'
  | 'bold'
  | 'docile'
  | 'impish'
  | 'lax'
  | 'relaxed'
  | 'modest'
  | 'mild'
  | 'bashful'
  | 'rash'
  | 'quiet'
  | 'calm'
  | 'gentle'
  | 'careful'
  | 'quirky'
  | 'sassy'
  | 'timid'
  | 'hasty'
  | 'jolly'
  | 'naive'
  | 'serious'

export const NATURE_STAT_ORDER: ReadonlyArray<NatureStatKey> = [
  'attack',
  'defense',
  'specialAttack',
  'specialDefense',
  'speed',
]

export const NATURE_STAT_LABEL: Record<NatureStatKey, string> = {
  attack: '공격',
  defense: '방어',
  specialAttack: '특수공격',
  specialDefense: '특수방어',
  speed: '스피드',
}

export interface Nature {
  name: string
  increased: NatureStatKey | null
  decreased: NatureStatKey | null
}

/**
 * 성격 25종의 한국어 이름과 능력치 보정.
 *
 * @remarks
 * - 키는 PokeAPI 성격 이름(소문자 영어)이다.
 * - HP는 성격 보정을 받지 않아 `NatureStatKey`에서 제외한다.
 */
export const NATURES: Record<NatureKey, Nature> = {
  hardy: { name: '노력', increased: null, decreased: null },
  lonely: { name: '외로움', increased: 'attack', decreased: 'defense' },
  adamant: { name: '고집', increased: 'attack', decreased: 'specialAttack' },
  naughty: {
    name: '개구쟁이',
    increased: 'attack',
    decreased: 'specialDefense',
  },
  brave: { name: '용감', increased: 'attack', decreased: 'speed' },
  bold: { name: '대담', increased: 'defense', decreased: 'attack' },
  docile: { name: '온순', increased: null, decreased: null },
  impish: {
    name: '장난꾸러기',
    increased: 'defense',
    decreased: 'specialAttack',
  },
  lax: { name: '촐랑', increased: 'defense', decreased: 'specialDefense' },
  relaxed: { name: '무사태평', increased: 'defense', decreased: 'speed' },
  modest: { name: '조심', increased: 'specialAttack', decreased: 'attack' },
  mild: { name: '의젓', increased: 'specialAttack', decreased: 'defense' },
  bashful: { name: '수줍음', increased: null, decreased: null },
  rash: {
    name: '덜렁',
    increased: 'specialAttack',
    decreased: 'specialDefense',
  },
  quiet: { name: '냉정', increased: 'specialAttack', decreased: 'speed' },
  calm: { name: '차분', increased: 'specialDefense', decreased: 'attack' },
  gentle: { name: '얌전', increased: 'specialDefense', decreased: 'defense' },
  careful: {
    name: '신중',
    increased: 'specialDefense',
    decreased: 'specialAttack',
  },
  quirky: { name: '변덕', increased: null, decreased: null },
  sassy: { name: '건방', increased: 'specialDefense', decreased: 'speed' },
  timid: { name: '겁쟁이', increased: 'speed', decreased: 'attack' },
  hasty: { name: '성급', increased: 'speed', decreased: 'defense' },
  jolly: { name: '명랑', increased: 'speed', decreased: 'specialAttack' },
  naive: { name: '천진난만', increased: 'speed', decreased: 'specialDefense' },
  serious: { name: '성실', increased: null, decreased: null },
}
