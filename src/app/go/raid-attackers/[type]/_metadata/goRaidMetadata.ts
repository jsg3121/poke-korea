import { Metadata } from 'next'

import { getGoWebPageJsonLd } from '~/constants/goJsonLd'
import { createMetadata } from '~/constants/seoMetaData'
import { PokemonType } from '~/graphql/typeGenerated'
import { getTypeLabel } from '~/modules/typeParams.module'
import { getGoRaidEntries } from '~/containers/go/raid/modules/goRaidEntry.module'
import { getGoRaidEntryLabel } from '~/containers/go/raid/modules/goRaidText.module'
import { buildGoRaidPath, GO_PATH } from '~/containers/go/shared/goPath.module'

const TOP_COUNT = 3

const buildGoRaidSeoText = (type: PokemonType) => {
  const label = getTypeLabel(type)
  const topNames = getGoRaidEntries(type)
    .slice(0, TOP_COUNT)
    .map(getGoRaidEntryLabel)
    .join(', ')

  return {
    title: `포켓몬고 ${label} 타입 레이드 티어 - 추천 포켓몬과 기술`,
    description: `포켓몬고 ${label} 타입 레이드 티어 1~${TOP_COUNT}위는 ${topNames} 순이에요. 순위별 추천 기술(노말 어택, 스페셜 어택)과 DPS를 한눈에 확인하세요.`,
  }
}

export const generateGoRaidMetadata = (type: PokemonType): Metadata => {
  const { title, description } = buildGoRaidSeoText(type)

  return createMetadata(title, description, buildGoRaidPath(type), title)
}

export const buildGoRaidJsonLd = (
  type: PokemonType,
): Record<string, unknown> => {
  const { title, description } = buildGoRaidSeoText(type)
  const path = buildGoRaidPath(type)

  return getGoWebPageJsonLd({
    name: title,
    description,
    path,
    trail: [
      { name: '포켓몬 GO', path: GO_PATH },
      { name: `${getTypeLabel(type)} 타입 레이드 티어`, path },
    ],
  })
}
