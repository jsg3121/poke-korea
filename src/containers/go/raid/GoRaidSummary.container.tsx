import { GoRaidEntry } from '~/components/go/shared/goRaidEntry.types'
import PageHeader from '~/components/pageHeader/PageHeader.component'

import {
  getGoRaidEntryLabel,
  getGoRaidTopNames,
} from './modules/goRaidText.module'

const LEGACY_SUFFIX = '(레거시)'

interface GoRaidSummaryProps {
  typeLabel: string
  /** 이 타입 공격이 약점인 타입이 있는지 여부 */
  hasWeakTarget: boolean
  topEntries: ReadonlyArray<GoRaidEntry>
}

const GoRaidSummary = ({
  typeLabel,
  hasWeakTarget,
  topEntries,
}: GoRaidSummaryProps) => {
  const topNames = getGoRaidTopNames(topEntries)
  const description = hasWeakTarget
    ? `${typeLabel} 타입이 약점인 레이드 보스에게 강한 포켓몬 순위와 추천 기술이에요.`
    : `${typeLabel} 타입 스페셜 어택을 쓰는 포켓몬끼리 상성 배율 없이(1배) 비교한 순위와 추천 기술이에요.`

  return (
    <>
      <PageHeader
        title={`포켓몬고 ${typeLabel} 타입 레이드 티어`}
        description={description}
      />
      <div className="break-keep text-base leading-relaxed text-primary-3">
        {!hasWeakTarget && (
          <p className="mb-2">
            {typeLabel} 타입 공격이 약점인 타입은 없어요. 레이드에서는 보스의
            약점 타입을 고르는 편이 유리해요.
          </p>
        )}
        <p>
          {typeLabel} 타입 레이드 티어 1~{topEntries.length}위는{' '}
          <strong className="font-semibold text-primary-4">{topNames}</strong>{' '}
          순이에요.
        </p>
        <ul className="mt-2 flex flex-col gap-1">
          {topEntries.map((entry) => (
            <li key={entry.id}>
              {getGoRaidEntryLabel(entry)}의 추천 기술은 노말 어택{' '}
              {entry.fastMove.name}
              {entry.fastMove.isLegacy && LEGACY_SUFFIX}, 스페셜 어택{' '}
              {entry.chargedMove.name}
              {entry.chargedMove.isLegacy && LEGACY_SUFFIX} 조합이에요.
            </li>
          ))}
        </ul>
      </div>
    </>
  )
}

export default GoRaidSummary
