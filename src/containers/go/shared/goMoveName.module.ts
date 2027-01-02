import { GoMoveFragment, PokemonType } from '~/graphql/typeGenerated'
import { getTypeLabel } from '~/modules/typeParams.module'

import { hasWeakTarget } from './goWeakTarget.module'

/** 타입마다 ID가 따로 있는 잠재파워인지 확인한다. */
export const isHiddenPower = (moveId: string): boolean =>
  moveId.startsWith('HIDDEN_POWER_')

/**
 * 레이드 추천 기술 이름을 만든다. 잠재파워는 필요한 타입을 함께 적는다.
 *
 * @param rankingType - 순위의 공격 타입. 노말 순위는 잠재파워 타입을 가리지 않아 이름만 적는다. 순위 타입이 없으면 잠재파워 타입을 언제나 적는다
 */
export const getGoMoveName = (
  move: GoMoveFragment,
  rankingType?: PokemonType,
): string =>
  isHiddenPower(move.id) &&
  (rankingType === undefined || hasWeakTarget(rankingType))
    ? `${move.name}(${getTypeLabel(move.type)})`
    : move.name
