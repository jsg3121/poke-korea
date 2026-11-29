import { useEffect, useRef } from 'react'

import { PokemonType } from '~/graphql/typeGenerated'
import { trackEvent } from '~/modules/analytics.module'
import { GameMode } from '~/context/GameMode.context'

import { toTypesParam } from '../shared/typeCalcEvent.util'

const STABLE_DELAY = 1500

/**
 * GO 탭에서 타입 조합이 잠시 그대로일 때 GO 계산 실행 이벤트를 보낸다.
 * @param selectTypeList 선택된 타입 목록
 * @param mode 현재 탭(본가·GO)
 */
export const useGoCalcTracking = (
  selectTypeList: Array<PokemonType>,
  mode: GameMode,
) => {
  const sentTypesRef = useRef(new Set<string>())
  const prevModeRef = useRef<GameMode>(mode)

  useEffect(() => {
    const switchedToGo = prevModeRef.current !== 'go' && mode === 'go'
    prevModeRef.current = mode

    if (mode !== 'go' || selectTypeList.length === 0) return undefined

    const types = toTypesParam(selectTypeList)
    if (sentTypesRef.current.has(types)) return undefined

    const trigger = switchedToGo ? 'mode_switch' : 'select'
    const timer = setTimeout(() => {
      sentTypesRef.current.add(types)
      trackEvent('go_calc_run', { types, trigger })
    }, STABLE_DELAY)

    return () => clearTimeout(timer)
  }, [selectTypeList, mode])
}
