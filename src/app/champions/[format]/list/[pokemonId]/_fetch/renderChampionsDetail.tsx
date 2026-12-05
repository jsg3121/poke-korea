import { notFound } from 'next/navigation'

import { getChampionsDetailJsonLd } from '~/constants/championsJsonLd'
import {
  buildChampionsDetailHref,
  ChampionsFormatSlug,
  getFormatShortLabel,
  parseFormatSlug,
  resolveFormatEnum,
} from '~/utils/championsFormat.util'
import ChampionsDetail from '~/views/champions/ChampionsDetail.view'

import {
  buildDetailDescription,
  buildDetailTitle,
  getOgImageUrls,
} from '../_metadata/generateChampionsDetailMetadata'
import { fetchChampionsDetail } from './fetchChampionsDetail'

interface RenderArgs {
  format: string
  pokemonId: string
  formCode?: string | null
}

export const renderChampionsDetail = async ({
  format,
  pokemonId,
  formCode,
}: RenderArgs) => {
  const formatSlug = parseFormatSlug(format)

  if (!formatSlug) {
    notFound()
  }

  const parsedPokemonId = parseInt(pokemonId, 10)
  if (Number.isNaN(parsedPokemonId) || parsedPokemonId <= 0) {
    notFound()
  }

  const detail = await fetchChampionsDetail({
    pokemonId: parsedPokemonId,
    format: resolveFormatEnum(formatSlug),
    formCode,
  })

  if (!detail?.pokemon) {
    notFound()
  }

  const detailPath = buildChampionsDetailHref({
    formatSlug,
    pokemonId: parsedPokemonId,
    formType: detail.pokemon.formType,
    formCode: detail.pokemon.formCode,
  })
  const pokemonName = detail.pokemon.name
  const meta = detail.meta
  const ogImages = getOgImageUrls(
    detail.pokemon.pokemonNumber,
    detail.pokemon.formType ?? 'normal',
    detail.pokemon.formIndex ?? 0,
  )
  const webPageJsonLd = getChampionsDetailJsonLd({
    formatSlug,
    formatLabel: getFormatShortLabel(formatSlug),
    pokemonName,
    detailPath,
    name: buildDetailTitle(detail.pokemon, formatSlug),
    description: buildDetailDescription(detail.pokemon, meta, formatSlug),
    imageUrl: ogImages.large,
    dateModified: meta?.updatedAt,
    entityInfo: {
      stats: detail.pokemon.stats,
      tier: meta?.tier,
      topMove: meta?.topMoves?.[0]?.name,
      topAbility: meta?.topAbilities?.[0]?.name,
      topItem: meta?.topItems?.[0]?.name,
    },
  })

  return (
    <>
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(webPageJsonLd) }}
      />
      <ChampionsDetail
        detail={detail}
        formatSlug={formatSlug as ChampionsFormatSlug}
      />
    </>
  )
}
