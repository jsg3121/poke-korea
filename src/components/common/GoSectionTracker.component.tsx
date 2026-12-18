'use client'

import { MouseEvent, ReactNode, useCallback } from 'react'

import { GoLinkTarget, GoSectionSource } from '~/types/analyticsEvent.types'
import { trackEvent } from '~/modules/analytics.module'
import { useInViewOnce } from '~/hooks/useInViewOnce'

interface GoSectionTrackerProps {
  source: GoSectionSource
  types: string
  children: ReactNode
}

const getLinkTarget = (pathname: string): GoLinkTarget | undefined => {
  if (pathname.startsWith('/type-effectiveness/')) return 'type_detail'
  if (pathname === '/type-effectiveness') return 'calculator'
  if (pathname.startsWith('/detail/')) return 'pokemon_detail'
  if (pathname === '/list') return 'list'
  return undefined
}

const GoSectionTracker = ({
  source,
  types,
  children,
}: GoSectionTrackerProps) => {
  const handleEnter = useCallback(() => {
    trackEvent('go_section_view', { section: source, types })
  }, [source, types])

  const observe = useInViewOnce<HTMLElement>(handleEnter)

  // 섹션이 화면 높이의 두 배보다 길면 면적 비율이 기준에 닿지 않으므로 첫 제목을 관찰한다
  const handleWrapperRef = useCallback(
    (node: HTMLDivElement | null) => {
      observe(node?.querySelector('h2') ?? node)
    },
    [observe],
  )

  // 링크마다 핸들러를 달지 않고 섹션 단위로 받아, 하위 링크 컴포넌트를 고치지 않는다
  const handleClickCapture = (event: MouseEvent<HTMLDivElement>) => {
    if (!(event.target instanceof Element)) return
    const anchor = event.target.closest('a')
    if (!anchor) return

    const url = new URL(anchor.href, window.location.origin)
    const linkTarget = getLinkTarget(url.pathname)
    if (!linkTarget) return

    trackEvent('go_section_link_click', {
      section: source,
      link_target: linkTarget,
      destination: `${url.pathname}${url.search}${url.hash}`.slice(0, 100),
    })
  }

  return (
    <div ref={handleWrapperRef} onClickCapture={handleClickCapture}>
      {children}
    </div>
  )
}

export default GoSectionTracker
