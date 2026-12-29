import { PokemonType } from '~/graphql/typeGenerated'

export interface GoMove {
  id: string
  name: string
  type: PokemonType
  kind: 'fast' | 'charged'
  /** PvE 위력 */
  power: number
  /** PvE 시간 */
  durationMs: number
  /** PvE 에너지. 빠른 기술은 획득량, 차지 기술은 소모량이며 0 이상이다 */
  energy: number
}

export interface GoMoveSet {
  /** GoMove.id 목록 */
  fastMoves: Array<string>
  chargedMoves: Array<string>
  legacyMoves: Array<string>
}

export interface GoForm extends GoMoveSet {
  /** 원본 speciesId */
  id: string
  number: number
  /** 폼 이름을 포함한 한국어 이름 */
  name: string
  /** 원시회귀는 'mega'다 */
  kind: 'base' | 'mega' | 'region' | 'form'
  /** getImageSrc에 넘기는 값 */
  imageCode: string
  types: Array<PokemonType>
  attack: number
  defense: number
  stamina: number
  /** 그림자가 출시됐으면 그 기술 목록 */
  shadow: GoMoveSet | null
}

export interface GoDataMeta {
  /** YYYY-MM-DD */
  sourceUpdatedAt: string
}

export interface GoRaidAttacker {
  form: GoForm
  isShadow: boolean
  fastMove: GoMove
  chargedMove: GoMove
  dps: number
  /** 1위를 100으로 둔 점수 비율 */
  percent: number
}
