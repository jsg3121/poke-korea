'use client'

import { useState } from 'react'

import Chip from '~/components/chip/Chip.component'
import InfoTip from '~/components/common/InfoTip.component'
import GoInfoCard from '~/components/go/pokemon/GoInfoCard.component'
import { GoRaidEntry } from '~/components/go/shared/goRaidEntry.types'
import GoRaidRankItem from '~/components/go/shared/GoRaidRankItem.component'

interface GoRaidCountersProps {
  name: string
  counters: ReadonlyArray<GoRaidEntry>
}

const COUNTER_LIMIT = 10

const TIP_TEXT =
  '보스의 타입과 기술을 반영한 계산값이지만 회피·날씨·친밀도·파티 구성은 반영하지 않아 실제 결과와 다를 수 있어요.'

const CHIP_ON_LIGHT_CLASS =
  '[&>button]:text-primary-1 [&>button]:opacity-100 [&>button[aria-pressed=true]]:bg-primary-1 [&>button[aria-pressed=true]]:text-white [&>button:focus-visible]:outline-primary-1'

const GoRaidCounters = ({ name, counters }: GoRaidCountersProps) => {
  const [isShadowExcluded, setIsShadowExcluded] = useState(false)
  const [isMegaExcluded, setIsMegaExcluded] = useState(false)

  const visibleCounters = counters
    .filter(
      ({ isShadow, isMega, isPrimal }) =>
        !(isShadowExcluded && isShadow) &&
        !(isMegaExcluded && (isMega || isPrimal)),
    )
    .slice(0, COUNTER_LIMIT)

  const handleClickShadowFilter = () => {
    setIsShadowExcluded((prev) => !prev)
  }

  const handleClickMegaFilter = () => {
    setIsMegaExcluded((prev) => !prev)
  }

  return (
    <GoInfoCard
      titleId="go-raid-counters"
      title={`${name} 레이드 카운터`}
      titleAction={
        <InfoTip
          text={TIP_TEXT}
          buttonLabel="레이드 카운터 계산 안내"
          className="-my-1.5 shrink-0 desktop:my-0"
          tipClassName="absolute left-0 top-full z-10 mt-1 w-max max-w-full break-keep leading-relaxed desktop:max-w-lg"
        />
      }
    >
      <div
        role="group"
        aria-label="카운터에서 제외할 포켓몬"
        className={`mb-4 flex flex-wrap gap-2 ${CHIP_ON_LIGHT_CLASS}`}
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
      <p role="status" className="sr-only">
        포켓몬 {visibleCounters.length}마리 표시 중
      </p>
      <ol className="grid grid-cols-1 gap-3 desktop:grid-cols-[repeat(auto-fill,minmax(20rem,1fr))] desktop:gap-4">
        {visibleCounters.map((counter, index) => (
          <GoRaidRankItem
            key={counter.id}
            rank={index + 1}
            entry={counter}
            surface="light"
          />
        ))}
      </ol>
      <ul className="mt-4 flex list-disc flex-col gap-1 break-keep pl-5 text-sm leading-relaxed text-primary-1">
        <li>
          레벨 40, 개체값 15/15/15인 포켓몬이 5성·메가 레이드의 보스를 상대할
          때를 기준으로 해요.
        </li>
        <li>
          보스가 쓸 수 있는 기술마다 계산해 평균을 낸 값이에요. 보스의 레거시
          기술은 뺐어요.
        </li>
        <li>메가 전용 기술은 메가 레벨이 최고일 때를 기준으로 해요.</li>
        <li>그래서 타입별 레이드 티어와 수치가 다를 수 있어요.</li>
        <li>
          순위는 DPS(1초에 주는 데미지)와 버티는 시간을 함께 본 점수순이에요.
          1위 대비는 이 점수를 1위와 비교한 값이에요.
        </li>
        <li>
          메가 제외를 누르면 원시회귀도 빠져요. 제외해도 1위 대비는 바뀌지
          않아요.
        </li>
      </ul>
    </GoInfoCard>
  )
}

export default GoRaidCounters
