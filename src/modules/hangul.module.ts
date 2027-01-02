const HANGUL_START = 0xac00
const HANGUL_END = 0xd7a3
const FINAL_CONSONANT_COUNT = 28

/**
 * 마지막 글자에 받침이 있는지 판별한다.
 *
 * @param word - 조사를 붙일 말
 * @returns 마지막 글자가 한글이 아니거나 빈 문자열이면 false
 */
export const hasFinalConsonant = (word: string): boolean => {
  const last = word.charCodeAt(word.length - 1)
  const isHangul = last >= HANGUL_START && last <= HANGUL_END
  return isHangul && (last - HANGUL_START) % FINAL_CONSONANT_COUNT !== 0
}
