import { GO_PATH } from '../../shared/goPath.module'

const GRAPHQL_INT_MAX = 2147483647

export const GO_HUB_PAGE_SIZE = 20

/**
 * URL의 page 값을 숫자로 바꾼다.
 *
 * @param value - 앞에 0이 없는 양의 정수만 유효하다. 없으면 1쪽이다
 * @returns 형식이 잘못됐거나 GraphQL Int 범위를 넘으면 undefined
 */
export const parseGoHubPage = (
  value: string | Array<string> | undefined,
): number | undefined => {
  if (value === undefined) return 1
  if (typeof value !== 'string' || !/^[1-9]\d*$/.test(value)) return undefined

  const page = Number(value)
  return page <= GRAPHQL_INT_MAX ? page : undefined
}

/** GO 허브의 쪽별 경로를 만든다. 1쪽은 page 값을 붙이지 않는다. */
export const buildGoHubPath = (page: number): string =>
  page === 1 ? GO_PATH : `${GO_PATH}?page=${page}`
