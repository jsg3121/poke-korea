import { PokemonType } from '~/graphql/typeGenerated'
import { buildTypeSlug } from '~/modules/typeParams.module'

export const GO_PATH = '/go'

/**
 * GO 포켓몬 상세에서 폼을 구분하는 해시를 만든다. `#`은 붙이지 않는다.
 *
 * @param formId - GoPokemonForm.id 또는 GoRaidAttacker.formId
 */
export const buildGoFormHash = (formId: string, isShadow: boolean): string =>
  isShadow ? `${formId}-shadow` : formId

/**
 * 도감번호로 GO 포켓몬 상세 경로를 만든다.
 *
 * @param formHash - `buildGoFormHash`의 결과. 생략하면 첫 폼이 열린다
 */
export const buildGoPokemonPath = (
  number: number,
  formHash?: string,
): string => {
  const path = `${GO_PATH}/pokemon/${number}`
  return formHash === undefined ? path : `${path}#${formHash}`
}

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
