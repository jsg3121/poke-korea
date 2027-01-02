import { PokemonType } from '~/graphql/typeGenerated'
import { buildTypeSlug } from '~/modules/typeParams.module'

export const GO_PATH = '/go'

/**
 * GO 포켓몬 상세 경로에서 폼을 구분하는 slug를 만든다.
 *
 * @remarks
 * `-shadow`로 끝나는지로 그림자를 판별하지 않는다. 항목 목록의 slug와 비교해 찾는다.
 *
 * @param formId - GoPokemonForm.id 또는 GoRaidAttacker.formId
 */
export const buildGoFormSlug = (formId: string, isShadow: boolean): string => {
  const slug = formId.replaceAll('_', '-')
  return isShadow ? `${slug}-shadow` : slug
}

/**
 * 도감번호로 GO 포켓몬 상세 경로를 만든다.
 *
 * @param slug - `buildGoFormSlug`의 결과. 기본 폼의 일반 모습이면 생략한다
 */
export const buildGoPokemonPath = (number: number, slug?: string): string => {
  const path = `${GO_PATH}/pokemon/${number}`
  return slug === undefined ? path : `${path}/${slug}`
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
