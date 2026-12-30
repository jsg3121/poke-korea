import { Metadata } from 'next'

import { createMetadata } from '~/constants/seoMetaData'
import { GoPokemonFormFragment } from '~/graphql/typeGenerated'
import { getGoMoveRows } from '~/containers/go/pokemon/utils/goMoves.util'
import { buildGoPokemonPath } from '~/containers/go/shared/goPath.module'

interface GoPokemonSeoText {
  title: string
  description: string
}

/**
 * 제목과 설명을 만든다. 메타데이터와 JSON-LD가 함께 쓴다.
 *
 * @param forms - 한 도감번호의 폼 목록. 비어 있지 않고 기본 폼이 첫 번째다
 */
export const getGoPokemonSeoText = (
  forms: ReadonlyArray<GoPokemonFormFragment>,
): GoPokemonSeoText => {
  const [{ name, attack, defense, stamina, moves, ...baseForm }] = forms
  const level50 = baseForm.maxCpLevel50.toLocaleString('ko-KR')
  const level40 = baseForm.maxCpLevel40.toLocaleString('ko-KR')
  const { fastMoves, chargedMoves, legacyMoveIds } = moves
  const fastCount = getGoMoveRows(fastMoves, legacyMoveIds).length
  const chargedCount = getGoMoveRows(chargedMoves, legacyMoveIds).length

  const contents = [
    `노말 어택 ${fastCount}개와 스페셜 어택 ${chargedCount}개 기술`,
    '레이드 티어',
    ...(forms.length > 1 ? [`다른 폼 ${forms.length - 1}개`] : []),
    ...(forms.some((form) => form.shadow) ? ['그림자 정보'] : []),
  ].join(', ')

  return {
    title: `포켓몬고 ${name} 최대 CP·기술·레이드 티어`,
    description: `포켓몬고 ${name} 최대 CP ${level50}(레벨 50)·${level40}(레벨 40), 공격 ${attack}·방어 ${defense}·체력 ${stamina}. ${contents}까지 한국어로 확인하세요.`,
  }
}

export const generateGoPokemonMetadata = (
  forms: ReadonlyArray<GoPokemonFormFragment>,
): Metadata => {
  const { title, description } = getGoPokemonSeoText(forms)

  return createMetadata(
    title,
    description,
    buildGoPokemonPath(forms[0].number),
    `${title} - 포케 코리아`,
  )
}
