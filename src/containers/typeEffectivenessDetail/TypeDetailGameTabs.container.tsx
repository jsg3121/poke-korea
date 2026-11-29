'use client'

import { ReactNode, useState } from 'react'

import SegmentedControl from '~/components/segmentedControl/SegmentedControl.component'

type GameTab = 'main' | 'go'

const TAB_ITEMS: ReadonlyArray<{ key: GameTab; label: string }> = [
  { key: 'main', label: '본편' },
  { key: 'go', label: '포켓몬 GO' },
]

interface TypeDetailGameTabsProps {
  mainSeries: ReactNode
  go: ReactNode
}

const TypeDetailGameTabs = ({ mainSeries, go }: TypeDetailGameTabsProps) => {
  const [tab, setTab] = useState<GameTab>('main')

  return (
    <div className="w-full pt-10 desktop:pt-14">
      <div className="rounded-2xl bg-primary-4 desktop:inline-block desktop:rounded-3xl">
        <SegmentedControl
          label="상성 기준"
          items={TAB_ITEMS}
          value={tab}
          onChange={setTab}
        />
      </div>

      {/* 숨긴 패널도 서버 HTML에 남겨 두어야 검색엔진이 GO 내용을 색인한다 */}
      <div hidden={tab !== 'main'}>
        {mainSeries}
        <p className="mt-4 text-sm text-primary-3">
          포켓몬 GO 배율은{' '}
          <button
            type="button"
            onClick={() => setTab('go')}
            className="font-semibold text-primary-4 underline underline-offset-2 focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-primary-4"
          >
            포켓몬 GO 탭
          </button>
          에서 볼 수 있어요.
        </p>
      </div>
      <div hidden={tab !== 'go'}>{go}</div>
    </div>
  )
}

export default TypeDetailGameTabs
