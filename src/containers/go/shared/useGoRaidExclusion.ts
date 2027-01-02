import { useState } from 'react'

import { GoRaidEntry } from '~/components/go/shared/goRaidEntry.types'

import { getVisibleGoRaidEntries } from './goRaidExclusion.module'

/**
 * 그림자·메가 제외 필터의 상태와 거른 결과.
 *
 * @param entries - 순위 순으로 정렬된 항목
 * @param limit - 화면에 보여줄 최대 개수
 */
export const useGoRaidExclusion = (
  entries: ReadonlyArray<GoRaidEntry>,
  limit: number,
) => {
  const [isShadowExcluded, setIsShadowExcluded] = useState(false)
  const [isMegaExcluded, setIsMegaExcluded] = useState(false)

  const toggleShadowExcluded = () => {
    setIsShadowExcluded((prev) => !prev)
  }

  const toggleMegaExcluded = () => {
    setIsMegaExcluded((prev) => !prev)
  }

  return {
    visibleEntries: getVisibleGoRaidEntries(
      entries,
      { isShadowExcluded, isMegaExcluded },
      limit,
    ),
    isShadowExcluded,
    isMegaExcluded,
    toggleShadowExcluded,
    toggleMegaExcluded,
  }
}
