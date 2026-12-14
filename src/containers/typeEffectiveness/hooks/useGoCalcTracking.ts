import { useEffect, useRef, useState } from 'react'

import { AnalyticsEventMap } from '~/types/analyticsEvent.types'
import { PokemonType } from '~/graphql/typeGenerated'
import { trackEvent } from '~/modules/analytics.module'
import { GameMode } from '~/context/GameMode.context'

import { toTypesParam } from '../shared/typeCalcEvent.util'

const STABLE_DELAY = 1500

type GoCalcTrigger = AnalyticsEventMap['go_calc_run']['trigger']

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
  const types = toTypesParam(selectTypeList)

  // 직전 탭·조합 비교를 effect 안의 ref로 하면 StrictMode의 effect 재실행 때
  // 첫 전환이 사라지므로 렌더 중에 계산한다. GO 패널은 본가에서 전환되는 순간
  // 처음 마운트되므로 직전 탭은 본가로 시작한다.
  const [prev, setPrev] = useState<{ mode: GameMode; types: string }>({
    mode: 'main',
    types,
  })
  const [trigger, setTrigger] = useState<GoCalcTrigger>('select')

  if (prev.mode !== mode || prev.types !== types) {
    setPrev({ mode, types })
    setTrigger(prev.mode !== 'go' && mode === 'go' ? 'mode_switch' : 'select')
  }

  useEffect(() => {
    if (mode !== 'go' || types === '') return undefined
    if (sentTypesRef.current.has(types)) return undefined

    const timer = setTimeout(() => {
      sentTypesRef.current.add(types)
      trackEvent('go_calc_run', { types, trigger })
    }, STABLE_DELAY)

    return () => clearTimeout(timer)
  }, [types, mode, trigger])
}
