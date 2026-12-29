import { getGoFormsByNumber } from '~/containers/go/shared/goData.module'
import { GoForm } from '~/containers/go/shared/goPokemon.types'

/**
 * URL의 도감번호로 폼 목록을 찾는다.
 *
 * @param slug - 앞에 0이 없는 양의 정수만 유효하다
 * @returns 형식이 잘못됐거나 없는 번호면 빈 배열
 */
export const getGoFormsBySlug = (slug: string): ReadonlyArray<GoForm> =>
  /^[1-9]\d*$/.test(slug) ? getGoFormsByNumber(Number(slug)) : []
