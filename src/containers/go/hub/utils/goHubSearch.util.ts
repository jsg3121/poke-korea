export const GO_HUB_SEARCH_MAX_LENGTH = 30

const FIRST_FIVE_WORDS = /^\s*(?:\S+\s+){0,4}\S*/

/**
 * 검색어를 서버 상한(30자, 5단어) 안으로 자른다.
 *
 * @param value - 입력창의 값
 * @returns 상한을 넘은 뒷부분을 뺀 값
 */
export const limitGoHubKeyword = (value: string): string =>
  value.slice(0, GO_HUB_SEARCH_MAX_LENGTH).match(FIRST_FIVE_WORDS)?.[0] ?? ''
