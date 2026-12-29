import { GoRaidEntry } from '~/components/go/raid/goRaidEntry.types'
import PageHeader from '~/components/pageHeader/PageHeader.component'

import { getGoRaidEntryLabel } from './modules/goRaidText.module'

const LEGACY_SUFFIX = '(레거시)'

interface GoRaidSummaryProps {
  typeLabel: string
  topEntries: ReadonlyArray<GoRaidEntry>
}

const GoRaidSummary = ({ typeLabel, topEntries }: GoRaidSummaryProps) => {
  const topNames = topEntries.map(getGoRaidEntryLabel).join(', ')

  return (
    <>
      <PageHeader
        title={`포켓몬고 ${typeLabel} 타입 레이드 티어`}
        description={`${typeLabel} 타입이 약점인 레이드 보스에게 강한 포켓몬 순위와 추천 기술이에요.`}
      />
      <div className="break-keep text-base leading-relaxed text-primary-3">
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
