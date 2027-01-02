import { parseGoPositiveInt } from '../../shared/goPositiveInt.module'

/**
 * URL의 도감번호를 숫자로 바꾼다.
 *
 * @param slug - 앞에 0이 없는 양의 정수만 유효하다
 * @returns 형식이 잘못됐거나 GraphQL Int 범위를 넘으면 undefined
 */
export const parseGoPokemonNumber = (slug: string): number | undefined =>
  parseGoPositiveInt(slug)
