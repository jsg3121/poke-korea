import { GoMoveFragment } from '~/graphql/typeGenerated'
import { GoMoveRow } from '~/components/go/pokemon/GoMoveTable.component'
import { isHiddenPower } from '~/containers/go/shared/goMoveName.module'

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
