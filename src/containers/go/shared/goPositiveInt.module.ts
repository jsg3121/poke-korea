const GRAPHQL_INT_MAX = 2147483647

/**
 * URL에서 읽은 양의 정수를 숫자로 바꾼다.
 *
 * @param value - 앞에 0이 없는 양의 정수만 유효하다
 * @returns 형식이 잘못됐거나 GraphQL Int 범위를 넘으면 undefined
 */
export const parseGoPositiveInt = (value: string): number | undefined => {
  if (!/^[1-9]\d*$/.test(value)) return undefined

  const number = Number(value)
  return number <= GRAPHQL_INT_MAX ? number : undefined
}
