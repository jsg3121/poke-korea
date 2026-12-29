'use client'

import { useState } from 'react'

import Chip from '~/components/chip/Chip.component'
import { GoRaidEntry } from '~/components/go/raid/goRaidEntry.types'
import GoRaidRankItem from '~/components/go/raid/GoRaidRankItem.component'
import { GO_RAID_RANK_LIMIT } from '~/containers/go/shared/go.constants'

interface GoRaidRankingProps {
  typeLabel: string
  entries: ReadonlyArray<GoRaidEntry>
}

const GoRaidRanking = ({ typeLabel, entries }: GoRaidRankingProps) => {
  const [isShadowExcluded, setIsShadowExcluded] = useState(false)
  const [isMegaExcluded, setIsMegaExcluded] = useState(false)

  const visibleEntries = entries
    .filter(
      ({ isShadow, isMega, isPrimal }) =>
        !(isShadowExcluded && isShadow) &&
        !(isMegaExcluded && (isMega || isPrimal)),
    )
    .slice(0, GO_RAID_RANK_LIMIT)

  const handleClickShadowFilter = () => {
    setIsShadowExcluded((prev) => !prev)
  }

  const handleClickMegaFilter = () => {
    setIsMegaExcluded((prev) => !prev)
  }

  return (
    <section
      aria-labelledby="go-raid-ranking"
      className="w-full pt-10 desktop:pt-14"
    >
      <h2
        id="go-raid-ranking"
        className="mb-4 text-xl font-semibold leading-tight text-primary-4 desktop:text-3xl"
      >
        {typeLabel} 타입 레이드 추천 포켓몬 순위
      </h2>
      <div
        role="group"
        aria-label="순위에서 제외할 포켓몬"
        className="mb-2 flex flex-wrap gap-6"
      >
        <Chip
          label="그림자 제외"
          clickable
          active={isShadowExcluded}
          onClick={handleClickShadowFilter}
        />
        <Chip
          label="메가 제외"
          clickable
          active={isMegaExcluded}
          onClick={handleClickMegaFilter}
        />
      </div>
      <p className="mb-4 text-xs text-primary-3 desktop:text-sm">
        메가 제외를 누르면 원시회귀도 빠져요. %는 제외하기 전 1위와 비교한
        값이에요.
      </p>
      <p role="status" className="sr-only">
        포켓몬 {visibleEntries.length}마리 표시 중
      </p>
      <ol className="flex flex-col gap-2">
        {visibleEntries.map((entry, index) => (
          <GoRaidRankItem key={entry.id} rank={index + 1} entry={entry} />
        ))}
      </ol>
    </section>
  )
}

export default GoRaidRanking
