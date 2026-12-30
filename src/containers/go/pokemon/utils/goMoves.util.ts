import {
  GoMoveFragment,
  GoMoveKind,
  GoMoveSetFragment,
} from '~/graphql/typeGenerated'
import { getTypeLabel } from '~/modules/typeParams.module'
import { GoMoveRow } from '~/components/go/pokemon/GoMoveTable.component'
import { isHiddenPower } from '~/containers/go/shared/goMoveName.module'

interface GoMoveDifference {
  label: string
  moveNames: Array<string>
}

const MOVE_KIND_LABEL: Record<GoMoveKind, string> = {
  [GoMoveKind.FAST]: '노말 어택',
  [GoMoveKind.CHARGED]: '스페셜 어택',
}

/**
 * 기술 목록을 표의 행으로 바꾼다. 타입별 잠재파워는 한 행으로 합친다.
 *
 * @param moves - 노말 어택 또는 스페셜 어택 목록
 * @param legacyMoveIds - 같은 폼의 레거시 기술 ID 목록
 */
export const getGoMoveRows = (
  moves: ReadonlyArray<GoMoveFragment>,
  legacyMoveIds: ReadonlyArray<string>,
): Array<GoMoveRow> => {
  const firstHiddenPowerId = moves.find(({ id }) => isHiddenPower(id))?.id

  return moves
    .filter(({ id }) => !isHiddenPower(id) || id === firstHiddenPowerId)
    .map(({ id, name, type, power, durationMs, energy }) => ({
      id,
      name,
      type: isHiddenPower(id) ? null : type,
      power,
      seconds: durationMs / 1000,
      energy,
      isLegacy: legacyMoveIds.includes(id),
    }))
}

const getMoveDescription = ({
  id,
  name,
  type,
  kind,
}: GoMoveFragment): string => {
  const kindLabel = MOVE_KIND_LABEL[kind]
  return isHiddenPower(id)
    ? `${name}(${kindLabel})`
    : `${name}(${getTypeLabel(type)} 타입 ${kindLabel})`
}

/**
 * 일반과 그림자가 배우는 기술의 차이를 돌려준다.
 *
 * @returns 차이가 있는 항목만 담는다. 레거시 여부까지 같으면 빈 배열
 */
export const getShadowMoveDifferences = (
  normal: GoMoveSetFragment,
  shadow: GoMoveSetFragment,
): Array<GoMoveDifference> => {
  const normalMoves = [...normal.fastMoves, ...normal.chargedMoves]
  const shadowMoves = [...shadow.fastMoves, ...shadow.chargedMoves]
  const normalMoveIds = normalMoves.map(({ id }) => id)
  const shadowMoveIds = shadowMoves.map(({ id }) => id)
  const sharedMoves = normalMoves.filter(({ id }) => shadowMoveIds.includes(id))

  const differences = [
    {
      label: '일반만 배우는 기술',
      moves: normalMoves.filter(({ id }) => !shadowMoveIds.includes(id)),
    },
    {
      label: '그림자만 배우는 기술',
      moves: shadowMoves.filter(({ id }) => !normalMoveIds.includes(id)),
    },
    {
      label: '일반에서만 레거시인 기술',
      moves: sharedMoves.filter(
        ({ id }) =>
          normal.legacyMoveIds.includes(id) &&
          !shadow.legacyMoveIds.includes(id),
      ),
    },
    {
      label: '그림자에서만 레거시인 기술',
      moves: sharedMoves.filter(
        ({ id }) =>
          shadow.legacyMoveIds.includes(id) &&
          !normal.legacyMoveIds.includes(id),
      ),
    },
  ]

  return differences
    .filter(({ moves }) => moves.length > 0)
    .map(({ label, moves }) => ({
      label,
      moveNames: [...new Set(moves.map(getMoveDescription))],
    }))
}
