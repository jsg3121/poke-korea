import { GoRaidEntry } from '~/components/go/shared/goRaidEntry.types'

export interface GoRaidExclusion {
  isShadowExcluded: boolean
  isMegaExcluded: boolean
}

/**
 * 제외 필터를 적용한 상위 항목을 순위 순으로 고른다.
 *
 * @param entries - 순위 순으로 정렬된 항목
 * @param exclusion - 켜진 필터. 메가 제외는 원시회귀도 뺀다
 * @param limit - 고를 최대 개수
 */
export const getVisibleGoRaidEntries = (
  entries: ReadonlyArray<GoRaidEntry>,
  { isShadowExcluded, isMegaExcluded }: GoRaidExclusion,
  limit: number,
): Array<GoRaidEntry> =>
  entries
    .filter(
      ({ isShadow, isMega, isPrimal }) =>
        !(isShadowExcluded && isShadow) &&
        !(isMegaExcluded && (isMega || isPrimal)),
    )
    .slice(0, limit)
