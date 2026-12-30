import { Metadata } from 'next'

import { getGoWebPageJsonLd } from '~/constants/goJsonLd'
import { createMetadata } from '~/constants/seoMetaData'
import { PokemonType } from '~/graphql/typeGenerated'
import { getTypeLabel } from '~/modules/typeParams.module'
import { GoRaidEntry } from '~/components/go/raid/goRaidEntry.types'
import {
  getGoRaidTopNames,
  GO_RAID_TOP_COUNT,
} from '~/containers/go/raid/modules/goRaidText.module'
import { buildGoRaidPath, GO_PATH } from '~/containers/go/shared/goPath.module'

const buildGoRaidSeoText = (
  type: PokemonType,
  entries: ReadonlyArray<GoRaidEntry>,
) => {
  const label = getTypeLabel(type)
  const topNames = getGoRaidTopNames(entries)

  return {
    title: `포켓몬고 ${label} 타입 레이드 티어 - 추천 포켓몬과 기술`,
    description: `포켓몬고 ${label} 타입 레이드 티어 1~${GO_RAID_TOP_COUNT}위는 ${topNames} 순이에요. 순위별 추천 기술(노말 어택, 스페셜 어택)과 DPS를 한눈에 확인하세요.`,
  }
}

export const generateGoRaidMetadata = (
  type: PokemonType,
  entries: ReadonlyArray<GoRaidEntry>,
): Metadata => {
  const { title, description } = buildGoRaidSeoText(type, entries)

  return createMetadata(title, description, buildGoRaidPath(type), title)
}

export const buildGoRaidJsonLd = (
  type: PokemonType,
  entries: ReadonlyArray<GoRaidEntry>,
): Record<string, unknown> => {
  const { title, description } = buildGoRaidSeoText(type, entries)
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
