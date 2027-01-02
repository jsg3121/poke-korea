/**
 * 목록 시작이 고정 영역에 가려져 있으면 바로 아래에 보이도록 올린다.
 *
 * @param stickyBar - 목록 위에 sticky로 고정되는 영역
 * @param list - 목록을 감싼 요소
 */
export const scrollToListStart = (
  stickyBar: HTMLElement | null,
  list: HTMLElement | null,
) => {
  if (!stickyBar || !list) return

  const stickyTop = parseFloat(getComputedStyle(stickyBar).top)
  const hiddenHeight =
    stickyTop + stickyBar.offsetHeight - list.getBoundingClientRect().top

  if (hiddenHeight > 0) {
    window.scrollBy({ top: -hiddenHeight, behavior: 'instant' })
  }
}
