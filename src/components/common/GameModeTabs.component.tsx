'use client'

import { ReactNode } from 'react'

import {
  GameMode,
  GameModeProvider,
  useGameMode,
} from '~/context/GameMode.context'
import SegmentedControl from '~/components/segmentedControl/SegmentedControl.component'

const TAB_ITEMS: ReadonlyArray<{ key: GameMode; label: string }> = [
  { key: 'main', label: '본편' },
  { key: 'go', label: '포켓몬 GO' },
]

interface GameModeTabsProps {
  mainSeries: ReactNode
  go: ReactNode
  className?: string
}

const GameModeTabsContent = ({
  mainSeries,
  go,
  className = 'pt-10 desktop:pt-14',
}: GameModeTabsProps) => {
  const { mode, setMode } = useGameMode()

  return (
    <div className={`w-full ${className}`}>
      <div className="rounded-2xl bg-primary-4 desktop:inline-block desktop:rounded-3xl">
        <SegmentedControl
          label="상성 기준"
          items={TAB_ITEMS}
          value={mode}
          onChange={setMode}
        />
      </div>

      {/* 숨긴 패널도 서버 HTML에 남겨 두어야 검색엔진이 GO 내용을 색인한다 */}
      <div hidden={mode !== 'main'}>
        {mainSeries}
        <p className="mt-4 text-sm text-primary-3">
          포켓몬 GO 배율은{' '}
          <button
            type="button"
            onClick={() => setMode('go')}
            className="font-semibold text-primary-4 underline underline-offset-2 focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-primary-4"
          >
            포켓몬 GO 탭
          </button>
          에서 볼 수 있어요.
        </p>
      </div>
      <div hidden={mode !== 'go'}>{go}</div>
    </div>
  )
}

const GameModeTabs = (props: GameModeTabsProps) => (
  <GameModeProvider>
    <GameModeTabsContent {...props} />
  </GameModeProvider>
)

export default GameModeTabs
