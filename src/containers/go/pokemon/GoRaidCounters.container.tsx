'use client'

import InfoTip from '~/components/common/InfoTip.component'
import GoInfoCard from '~/components/go/pokemon/GoInfoCard.component'
import { GoRaidEntry } from '~/components/go/shared/goRaidEntry.types'
import GoRaidExclusionChips from '~/components/go/shared/GoRaidExclusionChips.component'
import GoRaidRankItem from '~/components/go/shared/GoRaidRankItem.component'
import { GO_RAID_COUNTER_LIMIT } from '~/containers/go/shared/go.constants'
import { useGoRaidExclusion } from '~/containers/go/shared/useGoRaidExclusion'

interface GoRaidCountersProps {
  name: string
  counters: ReadonlyArray<GoRaidEntry>
  isShadow: boolean
}

const TIP_TEXT =
  '보스의 타입과 기술을 반영한 계산값이지만 회피·날씨·친밀도·파티 구성은 반영하지 않아 실제 결과와 다를 수 있어요.'

const CHIP_ON_LIGHT_CLASS =
  '[&>button]:text-primary-1 [&>button]:opacity-100 [&>button[aria-pressed=true]]:bg-primary-1 [&>button[aria-pressed=true]]:text-white [&>button:focus-visible]:outline-primary-1'

const GoRaidCounters = ({ name, counters, isShadow }: GoRaidCountersProps) => {
  const {
    visibleEntries: visibleCounters,
    isShadowExcluded,
    isMegaExcluded,
    toggleShadowExcluded,
    toggleMegaExcluded,
  } = useGoRaidExclusion(counters, GO_RAID_COUNTER_LIMIT)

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
      <GoRaidExclusionChips
        label="카운터에서 제외할 포켓몬"
        className={`mb-4 flex flex-wrap gap-2 ${CHIP_ON_LIGHT_CLASS}`}
        isShadowExcluded={isShadowExcluded}
        isMegaExcluded={isMegaExcluded}
        onClickShadowFilter={toggleShadowExcluded}
        onClickMegaFilter={toggleMegaExcluded}
      />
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
        {isShadow && (
          <li>
            그림자 레이드도 일반 모습의 보스를 기준으로 계산했어요. 버티는
            시간과 DPS가 실제와 다를 수 있어요.
          </li>
        )}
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
