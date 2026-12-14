'use client'

import { useEffect, useState } from 'react'

import { PokemonTypes } from '~/types/pokemonTypes.types'
import {
  calculateGoDefense,
  GO_MULTIPLIER_LABEL,
  GoEffectivenessGroup,
  GoEffectivenessStep,
} from '~/modules/goTypeEffectiveness.module'
import { useGameMode } from '~/context/GameMode.context'
import { useTypeEffectiveness } from '~/context/TypeEffectiveness.context'
import TypeResultSection, {
  TypeResultRow,
} from '~/components/typeEffectiveness/TypeResultSection.component'

import { useGoCalcTracking } from './hooks/useGoCalcTracking'
import { GO_RESULT_TITLE_ID } from './shared/resultTitle.constants'

const STEP_STYLE: Record<
  GoEffectivenessStep,
  { textClass: string; borderClass: string }
> = {
  2: { textClass: 'text-grade-danger', borderClass: 'border-grade-danger' },
  1: { textClass: 'text-grade-warning', borderClass: 'border-grade-warning' },
  0: { textClass: 'text-primary-4', borderClass: 'border-primary-3' },
  [-1]: { textClass: 'text-grade-good', borderClass: 'border-grade-good' },
  [-2]: { textClass: 'text-grade-better', borderClass: 'border-grade-better' },
  [-3]: { textClass: 'text-grade-best', borderClass: 'border-grade-best' },
}

const toRow = ({ step, entries }: GoEffectivenessGroup): TypeResultRow => {
  const style = STEP_STYLE[step]
  const label = GO_MULTIPLIER_LABEL[step]
  return {
    description:
      step > 0
        ? `${label}의 데미지를 줄 수 있어요`
        : `${label}의 데미지만 줄 수 있어요`,
    textClass: style.textClass,
    borderClass: style.borderClass,
    types: entries.map((entry) => entry.type),
  }
}

const GoTypeCalculatorResult = () => {
  const { selectTypeList } = useTypeEffectiveness()
  const { mode } = useGameMode()
  useGoCalcTracking(selectTypeList, mode)

  // 문구를 담은 채 새로 삽입된 라이브 리전은 화면 낭독기가 읽지 않으므로
  // 빈 상태로 마운트한 뒤 다음 작업에서 문구를 채운다.
  // 클릭으로 마운트되면 effect가 같은 작업 안에서 실행되어 삽입과 구분되지 않는다
  const [isLiveRegionReady, setIsLiveRegionReady] = useState(false)
  useEffect(() => {
    const timer = setTimeout(() => setIsLiveRegionReady(true))
    return () => clearTimeout(timer)
  }, [])

  const groups = calculateGoDefense(selectTypeList)
  const hasSelection = selectTypeList.length > 0
  const selectTypeListKo = selectTypeList
    .map((type) => PokemonTypes[type])
    .join(' + ')
  const immuneLabels = groups
    .flatMap((group) => group.entries)
    .filter((entry) => entry.isMainSeriesImmune)
    .map((entry) => PokemonTypes[entry.type])

  return (
    <div className="w-full">
      <p aria-live="polite" className="sr-only">
        {isLiveRegionReady && hasSelection && mode === 'go'
          ? `${selectTypeListKo} 타입 포켓몬고 상성 결과가 표시되었습니다`
          : ''}
      </p>
      {hasSelection && (
        <section className="w-full pt-6 desktop:pt-8">
          <h2
            id={GO_RESULT_TITLE_ID}
            tabIndex={-1}
            className="scroll-mt-16 text-xl desktop:scroll-mt-32 desktop:text-3xl font-semibold text-primary-4 leading-tight"
          >
            {selectTypeListKo} 타입은 포켓몬고에서 이렇게 상대하세요!
          </h2>
          <p className="mt-2 text-base text-primary-4/80">
            포켓몬고 배율 기준이에요. 타입을 누르면 해당 타입 포켓몬을 도감에서
            볼 수 있어요.
          </p>

          <div className="mt-6 grid grid-cols-1 gap-4 desktop:grid-cols-2 desktop:gap-8">
            <TypeResultSection
              title="이런 타입을 쓰면 좋아요!"
              rows={groups.filter((group) => group.step > 0).map(toRow)}
            />
            <TypeResultSection
              title="이런 타입은 조심해야 해요!"
              rows={groups.filter((group) => group.step < 0).map(toRow)}
            />
          </div>

          {immuneLabels.length > 0 && (
            <p className="mt-4 text-sm text-primary-3">
              ※ 포켓몬고에는 효과 없음이 없어요. 본가에서 데미지를 줄 수 없던{' '}
              {immuneLabels.join('·')} 타입도 위 배율로 들어가요.
            </p>
          )}
        </section>
      )}
    </div>
  )
}

export default GoTypeCalculatorResult
