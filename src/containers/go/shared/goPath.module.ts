import { PokemonType } from '~/graphql/typeGenerated'
import { buildTypeSlug } from '~/modules/typeParams.module'

export const GO_PATH = '/go'

/** 도감번호로 GO 포켓몬 상세 경로를 만든다. */
export const buildGoPokemonPath = (number: number): string =>
  `${GO_PATH}/pokemon/${number}`

/** 타입별 레이드 공격 순위 경로를 만든다. */
export const buildGoRaidPath = (type: PokemonType): string =>
  `${GO_PATH}/raid-attackers/${buildTypeSlug(type)}`

/**
 * 원시회귀 폼인지 확인한다.
 *
 * @param formId - GoPokemonForm.id 또는 GoRaidAttacker.formId
 */
export const isGoPrimal = (formId: string): boolean =>
  formId.split('_').includes('primal')
