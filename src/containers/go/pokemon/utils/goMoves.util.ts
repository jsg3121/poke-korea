import { getTypeLabel } from '~/modules/typeParams.module'
import { GoMoveRow } from '~/components/go/pokemon/GoMoveTable.component'
import { getGoMove } from '~/containers/go/shared/goData.module'
import { GoMove, GoMoveSet } from '~/containers/go/shared/goPokemon.types'

interface GoMoveDifference {
  label: string
  moveNames: Array<string>
}

const MOVE_KIND_LABEL: Record<GoMove['kind'], string> = {
  fast: '노말 어택',
  charged: '스페셜 어택',
}

const isHiddenPower = (moveId: string): boolean =>
  moveId.startsWith('HIDDEN_POWER_')

/**
 * 기술 ID 목록을 표의 행으로 바꾼다. 타입별 잠재파워는 한 행으로 합친다.
 *
 * @param moveIds - 노말 어택 또는 스페셜 어택 ID 목록
 * @param legacyMoveIds - 같은 폼의 레거시 기술 ID 목록
 */
export const getGoMoveRows = (
  moveIds: ReadonlyArray<string>,
  legacyMoveIds: ReadonlyArray<string>,
): Array<GoMoveRow> => {
  const firstHiddenPowerId = moveIds.find(isHiddenPower)

  return moveIds
    .filter((id) => !isHiddenPower(id) || id === firstHiddenPowerId)
    .map((id) => {
      const move = getGoMove(id)
      return {
        id,
        name: move.name,
        type: isHiddenPower(id) ? null : move.type,
        power: move.power,
        seconds: move.durationMs / 1000,
        energy: move.energy,
        isLegacy: legacyMoveIds.includes(id),
      }
    })
}

/** 추천 기술 이름을 만든다. 잠재파워는 필요한 타입을 함께 적는다. */
export const getGoMoveName = (move: GoMove): string =>
  isHiddenPower(move.id)
    ? `${move.name}(${getTypeLabel(move.type)})`
    : move.name

const getMoveDescription = (moveId: string): string => {
  const move = getGoMove(moveId)
  const kindLabel = MOVE_KIND_LABEL[move.kind]
  return isHiddenPower(moveId)
    ? `${move.name}(${kindLabel})`
    : `${move.name}(${getTypeLabel(move.type)} 타입 ${kindLabel})`
}

/**
 * 일반과 그림자가 배우는 기술의 차이를 돌려준다.
 *
 * @returns 차이가 있는 항목만 담는다. 레거시 여부까지 같으면 빈 배열
 */
export const getShadowMoveDifferences = (
  normal: GoMoveSet,
  shadow: GoMoveSet,
): Array<GoMoveDifference> => {
  const normalMoves = [...normal.fastMoves, ...normal.chargedMoves]
  const shadowMoves = [...shadow.fastMoves, ...shadow.chargedMoves]
  const sharedMoves = normalMoves.filter((id) => shadowMoves.includes(id))

  const differences = [
    {
      label: '일반만 배우는 기술',
      moveIds: normalMoves.filter((id) => !shadowMoves.includes(id)),
    },
    {
      label: '그림자만 배우는 기술',
      moveIds: shadowMoves.filter((id) => !normalMoves.includes(id)),
    },
    {
      label: '일반에서만 레거시인 기술',
      moveIds: sharedMoves.filter(
        (id) =>
          normal.legacyMoves.includes(id) && !shadow.legacyMoves.includes(id),
      ),
    },
    {
      label: '그림자에서만 레거시인 기술',
      moveIds: sharedMoves.filter(
        (id) =>
          shadow.legacyMoves.includes(id) && !normal.legacyMoves.includes(id),
      ),
    },
  ]

  return differences
    .filter(({ moveIds }) => moveIds.length > 0)
    .map(({ label, moveIds }) => ({
      label,
      moveNames: [...new Set(moveIds.map(getMoveDescription))],
    }))
}
