import { PokemonType } from '~/graphql/typeGenerated'

export interface GoRaidEntryMove {
  name: string
  isLegacy: boolean
}

export interface GoRaidEntry {
  id: string
  name: string
  href: string
  imageSrc: string
  types: PokemonType[]
  isShadow: boolean
  /** 원시회귀는 포함하지 않는다 */
  isMega: boolean
  isPrimal: boolean
  fastMove: GoRaidEntryMove
  chargedMove: GoRaidEntryMove
  dps: number
  /** 거르기 전 1위를 100으로 둔 점수 비율 */
  percent: number
  /** 기술, 점수, 타입이 같아 이 줄로 묶은 다른 폼의 수 */
  sameFormCount: number
  /** 보스가 정해진 카운터에만 있다 */
  survivalSeconds?: number
}
