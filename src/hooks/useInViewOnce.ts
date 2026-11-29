'use client'

import { useEffect, useRef, useState } from 'react'

const DEFAULT_THRESHOLD = 0.5

/**
 * 요소가 화면에 threshold 비율 이상 처음 보일 때 콜백을 한 번만 실행한다.
 * @param onEnter 처음 보일 때 실행할 함수
 * @param threshold 보이는 비율 기준(0~1)
 */
export const useInViewOnce = <T extends HTMLElement>(
  onEnter: () => void,
  threshold: number = DEFAULT_THRESHOLD,
): ((node: T | null) => void) => {
  const [node, setNode] = useState<T | null>(null)
  const onEnterRef = useRef(onEnter)
  const firedRef = useRef(false)

  useEffect(() => {
    onEnterRef.current = onEnter
  }, [onEnter])

  useEffect(() => {
    if (!node || firedRef.current || !('IntersectionObserver' in window)) {
      return undefined
    }

    const observer = new IntersectionObserver(
      (entries) => {
        if (entries.some((entry) => entry.isIntersecting)) {
          firedRef.current = true
          onEnterRef.current()
          observer.disconnect()
        }
      },
      { threshold },
    )
    observer.observe(node)

    return () => observer.disconnect()
  }, [node, threshold])

  return setNode
}
