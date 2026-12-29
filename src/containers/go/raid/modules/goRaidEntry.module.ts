/** 서버 컴포넌트에서만 import한다 — goCalc.module이 전체 JSON을 함께 불러온다. */
import { PokemonType } from '~/graphql/typeGenerated'
import { getImageSrc } from '~/modules/image.module'
import {
  GoRaidEntry,
  GoRaidEntryMove,
} from '~/components/go/raid/goRaidEntry.types'
import { GO_RAID_FILTER_POOL } from '~/containers/go/shared/go.constants'
import { getRaidAttackers } from '~/containers/go/shared/goCalc.module'
import { getGoMoveName } from '~/containers/go/shared/goMoveName.module'
import {
  buildGoPokemonPath,
  isGoPrimal,
} from '~/containers/go/shared/goPath.module'
import { GoMove, GoRaidAttacker } from '~/containers/go/shared/goPokemon.types'

const toGoRaidEntry = (
  { form, isShadow, fastMove, chargedMove, dps, percent }: GoRaidAttacker,
  type: PokemonType,
): GoRaidEntry => {
  const legacyMoves =
    (isShadow ? form.shadow?.legacyMoves : form.legacyMoves) ?? []
  const isPrimal = isGoPrimal(form.id)

  const toEntryMove = (move: GoMove): GoRaidEntryMove => ({
    name: getGoMoveName(move, type),
    isLegacy: legacyMoves.includes(move.id),
  })

  return {
    id: isShadow ? `${form.id}-shadow` : form.id,
    name: form.name,
    href: buildGoPokemonPath(form.number),
    imageSrc: getImageSrc({ imageCode: form.imageCode, isShiny: false }),
    isShadow,
    isMega: form.kind === 'mega' && !isPrimal,
    isPrimal,
    fastMove: toEntryMove(fastMove),
    chargedMove: toEntryMove(chargedMove),
    dps,
    percent,
  }
}

/**
 * 타입별 레이드 순위에서 화면에 필요한 필드만 추린다.
 *
 * @returns 거르기에 쓰는 앞 GO_RAID_FILTER_POOL개
 */
export const getGoRaidEntries = (
  type: PokemonType,
): ReadonlyArray<GoRaidEntry> =>
  getRaidAttackers(type)
    .slice(0, GO_RAID_FILTER_POOL)
    .map((attacker) => toGoRaidEntry(attacker, type))
