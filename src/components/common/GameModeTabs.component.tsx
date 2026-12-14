'use client'

import { ReactNode, useEffect, useRef, useState } from 'react'

import {
  GameMode,
  GameModeProvider,
  useGameMode,
} from '~/context/GameMode.context'
import SegmentedControl from '~/components/segmentedControl/SegmentedControl.component'

const TAB_ITEMS: ReadonlyArray<{ key: GameMode; label: string }> = [
  { key: 'main', label: '본가' },
  { key: 'go', label: '포켓몬고' },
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
  const [hasOpenedGo, setHasOpenedGo] = useState(false)
  const goPanelRef = useRef<HTMLDivElement>(null)
  const shouldFocusGoPanelRef = useRef(false)

  const handleChangeMode = (nextMode: GameMode) => {
    if (nextMode === 'go') setHasOpenedGo(true)
    setMode(nextMode)
  }

  // 안내 버튼이 있던 본가 패널이 숨겨지면 포커스가 사라지므로 GO 패널로 옮긴다
  useEffect(() => {
    if (mode !== 'go' || !shouldFocusGoPanelRef.current) return
    shouldFocusGoPanelRef.current = false

    const panel = goPanelRef.current
    if (!panel) return

    const prefersReducedMotion = window.matchMedia(
      '(prefers-reduced-motion: reduce)',
    ).matches
    panel.scrollIntoView({
      behavior: prefersReducedMotion ? 'auto' : 'smooth',
      block: 'start',
    })
    panel.focus({ preventScroll: true })
  }, [mode])

  const handleClickGoHint = () => {
    shouldFocusGoPanelRef.current = true
    handleChangeMode('go')
  }

  return (
    <div className={`w-full ${className}`}>
      <div className="rounded-2xl bg-primary-4 desktop:inline-block desktop:rounded-3xl">
        <SegmentedControl
          label="상성 기준"
          items={TAB_ITEMS}
          value={mode}
          onChange={handleChangeMode}
        />
      </div>

      <div hidden={mode !== 'main'}>
        {mainSeries}
        <p className="mt-4 text-sm text-primary-3">
          포켓몬고 배율은{' '}
          <button
            type="button"
            onClick={handleClickGoHint}
            className="font-semibold text-primary-4 underline underline-offset-2 focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-primary-4"
          >
            포켓몬고 탭
          </button>
          에서 볼 수 있어요.
        </p>
      </div>
      <div
        ref={goPanelRef}
        role="region"
        aria-label="포켓몬고 배율"
        tabIndex={-1}
        hidden={mode !== 'go'}
        className="scroll-mt-16 focus:outline-none desktop:scroll-mt-32"
      >
        {hasOpenedGo && go}
      </div>
    </div>
  )
}

const GameModeTabs = (props: GameModeTabsProps) => (
  <GameModeProvider>
    <GameModeTabsContent {...props} />
  </GameModeProvider>
)

export default GameModeTabs
