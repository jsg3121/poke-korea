'use client'

import { useState } from 'react'

import Chip from '~/components/chip/Chip.component'
import { GoRaidEntry } from '~/components/go/raid/goRaidEntry.types'
import GoRaidRankHeader from '~/components/go/raid/GoRaidRankHeader.component'
import GoRaidRankItem from '~/components/go/raid/GoRaidRankItem.component'
import GoRaidTopCard from '~/components/go/raid/GoRaidTopCard.component'
import { GO_RAID_RANK_LIMIT } from '~/containers/go/shared/go.constants'

import { GO_RAID_TOP_COUNT } from './modules/goRaidText.module'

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
  const topEntries = visibleEntries.slice(0, GO_RAID_TOP_COUNT)
  const restEntries = visibleEntries.slice(GO_RAID_TOP_COUNT)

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
      <div className="mb-4 flex flex-col gap-1 break-keep text-xs text-primary-3 desktop:text-sm">
        <p>
          순위는 DPS(1초에 주는 데미지)와 버티는 힘을 함께 계산한 점수순이에요.
          1위 대비는 이 점수를 1위와 비교한 값이에요.
        </p>
        <p>
          메가 제외를 누르면 원시회귀도 빠져요. 제외해도 1위 대비는 바뀌지
          않아요.
        </p>
      </div>
      <p role="status" className="sr-only">
        포켓몬 {visibleEntries.length}마리 표시 중
      </p>
      <ol className="grid grid-cols-2 gap-x-4 gap-y-6 pt-1 desktop:mx-auto desktop:max-w-3xl desktop:grid-cols-3 desktop:gap-x-6 desktop:pt-4">
        {topEntries.map((entry, index) => (
          <GoRaidTopCard key={entry.id} rank={index + 1} entry={entry} />
        ))}
      </ol>
      {restEntries.length > 0 && (
        <div className="mt-6 desktop:mt-8">
          <GoRaidRankHeader />
          <ol start={GO_RAID_TOP_COUNT + 1} className="flex flex-col gap-2">
            {restEntries.map((entry, index) => (
              <GoRaidRankItem
                key={entry.id}
                rank={GO_RAID_TOP_COUNT + index + 1}
                entry={entry}
              />
            ))}
          </ol>
        </div>
      )}
    </section>
  )
}

export default GoRaidRanking
