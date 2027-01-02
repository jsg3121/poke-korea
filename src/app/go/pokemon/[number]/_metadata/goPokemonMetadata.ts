import { Metadata } from 'next'

import { createMetadata } from '~/constants/seoMetaData'
import { GoFormItem } from '~/containers/go/pokemon/utils/goFormItems.util'
import { getGoMoveRows } from '~/containers/go/pokemon/utils/goMoves.util'

interface GoPokemonSeoText {
  title: string
  description: string
}

const getOtherFormContents = (
  items: ReadonlyArray<GoFormItem>,
): Array<string> => {
  const otherFormCount = items.filter(({ isShadow }) => !isShadow).length - 1
  return [
    ...(otherFormCount > 0 ? [`다른 폼 ${otherFormCount}개`] : []),
    ...(items.some(({ isShadow }) => isShadow) ? ['그림자 정보'] : []),
  ]
}

const getCatchCpText = ({ name, catchCp }: GoFormItem['form']): string => {
  if (!catchCp) return ''
  const target = catchCp.name === name ? '' : `${catchCp.name} `
  return `레이드에서 잡을 때 ${target}100% CP ${catchCp.raid.toLocaleString('ko-KR')}. `
}

/**
 * 제목과 설명을 만든다. 메타데이터와 JSON-LD가 함께 쓴다.
 *
 * @param items - 한 도감번호의 전환 항목 목록. 비어 있지 않고 기본 폼이 첫 번째다
 * @param activeItem - `items` 중 지금 보는 항목
 */
export const getGoPokemonSeoText = (
  items: ReadonlyArray<GoFormItem>,
  activeItem: GoFormItem,
): GoPokemonSeoText => {
  const { name, form, moves } = activeItem
  const { attack, defense, stamina } = form
  const level50 = form.maxCpLevel50.toLocaleString('ko-KR')
  const level40 = form.maxCpLevel40.toLocaleString('ko-KR')
  const { fastMoves, chargedMoves, legacyMoveIds } = moves
  const fastCount = getGoMoveRows(fastMoves, legacyMoveIds).length
  const chargedCount = getGoMoveRows(chargedMoves, legacyMoveIds).length

  const contents = [
    `기술 ${fastCount + chargedCount}개`,
    '레이드 카운터·티어',
    ...(activeItem.slug === items[0].slug ? getOtherFormContents(items) : []),
  ].join(', ')
  const catchCpText = getCatchCpText(form)

  return {
    title: `포켓몬고 ${name} 최대 CP·기술·레이드 티어`,
    description: `포켓몬고 ${name} 최대 CP ${level50}(레벨 50)·${level40}(레벨 40), 공격 ${attack}·방어 ${defense}·체력 ${stamina}. ${catchCpText}${contents}까지 확인하세요.`,
  }
}

export const generateGoPokemonMetadata = (
  items: ReadonlyArray<GoFormItem>,
  activeItem: GoFormItem,
): Metadata => {
  const { title, description } = getGoPokemonSeoText(items, activeItem)

  return createMetadata(
    title,
    description,
    activeItem.canonicalPath,
    `${title} - 포케 코리아`,
  )
}
