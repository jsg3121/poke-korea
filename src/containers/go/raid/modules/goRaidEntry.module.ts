import {
  GoFormKind,
  GoRaidAttackerFragment,
  PokemonType,
} from '~/graphql/typeGenerated'
import { getImageSrc } from '~/modules/image.module'
import { GoRaidEntry } from '~/components/go/raid/goRaidEntry.types'
import { getGoMoveName } from '~/containers/go/shared/goMoveName.module'
import {
  buildGoFormHash,
  buildGoPokemonPath,
  isGoPrimal,
} from '~/containers/go/shared/goPath.module'

/**
 * API의 레이드 공격 포켓몬을 화면에 필요한 값으로 바꾼다.
 *
 * @param type - 순위의 공격 타입
 */
export const toGoRaidEntry = (
  attacker: GoRaidAttackerFragment,
  type: PokemonType,
): GoRaidEntry => {
  const { formId, name, number, imageCode, kind, isShadow, dps, percent } =
    attacker
  const isPrimal = isGoPrimal(formId)
  const formHash = buildGoFormHash(formId, isShadow)

  return {
    id: formHash,
    name,
    href: buildGoPokemonPath(number, formHash),
    imageSrc: getImageSrc({ imageCode, isShiny: false }),
    types: attacker.types,
    isShadow,
    isMega: kind === GoFormKind.MEGA && !isPrimal,
    isPrimal,
    fastMove: {
      name: getGoMoveName(attacker.fastMove, type),
      isLegacy: attacker.isFastMoveLegacy,
    },
    chargedMove: {
      name: getGoMoveName(attacker.chargedMove, type),
      isLegacy: attacker.isChargedMoveLegacy,
    },
    dps,
    percent,
    sameFormCount: attacker.sameFormCount,
  }
}
