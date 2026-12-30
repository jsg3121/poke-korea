import { useEffect, useRef } from 'react'

import { GO_PATH } from '../../shared/goPath.module'

interface UseGoHubPageUrlParams {
  startPage: number
  itemCount: number
  enabled: boolean
}

const replacePageParam = (page: number) => {
  const url = new URL(window.location.href)
  const currentPage = url.searchParams.get('page') ?? '1'
  if (url.pathname !== GO_PATH || currentPage === String(page)) return

  if (page === 1) {
    url.searchParams.delete('page')
  } else {
    url.searchParams.set('page', String(page))
  }
  window.history.replaceState(null, '', url)
}

/**
 * 화면 중간을 지난 마지막 쪽을 주소의 page 값에 맞춘다.
 *
 * @param startPage - 목록이 시작하는 쪽
 * @param itemCount - 지금까지 그린 카드 수
 * @param enabled - false면 주소를 바꾸지 않는다
 * @returns 목록에 연결할 ref. 쪽의 첫 카드에는 `data-page`가 있어야 한다
 */
export const useGoHubPageUrl = ({
  startPage,
  itemCount,
  enabled,
}: UseGoHubPageUrlParams) => {
  const listRef = useRef<HTMLUListElement>(null)

  useEffect(() => {
    if (!enabled || !listRef.current) return

    const passedPages = new Set<number>()
    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach(({ target, isIntersecting }) => {
          const page = Number(target.getAttribute('data-page'))
          if (isIntersecting) {
            passedPages.add(page)
          } else {
            passedPages.delete(page)
          }
        })
        replacePageParam(Math.max(startPage, ...passedPages))
      },
      // 위쪽을 충분히 넓혀야 한 번에 멀리 스크롤해도 지나친 카드가 빠지지 않는다
      { rootMargin: '1000000px 0px -50% 0px' },
    )

    listRef.current
      .querySelectorAll('[data-page]')
      .forEach((element) => observer.observe(element))

    return () => observer.disconnect()
  }, [startPage, itemCount, enabled])

  return listRef
}
