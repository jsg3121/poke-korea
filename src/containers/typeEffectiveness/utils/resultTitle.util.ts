import {
  GO_RESULT_TITLE_ID,
  RESULT_TITLE_ID,
} from '../shared/resultTitle.constants'

/**
 * 계산 결과 제목이 화면 위쪽에 오도록 스크롤하고, 필요하면 포커스를 옮긴다.
 * @param shouldFocus 키보드로 고른 경우처럼 포커스를 결과 제목으로 옮겨야 하는지
 */
export const moveToResultTitle = (shouldFocus: boolean) => {
  // 본가 결과와 (GO 탭을 연 뒤의) GO 결과가 함께 DOM에 있을 수 있으므로 숨겨지지 않은 쪽을 고른다
  const title = [RESULT_TITLE_ID, GO_RESULT_TITLE_ID]
    .map((id) => document.getElementById(id))
    .find((element) => element !== null && element.offsetParent !== null)
  if (!title) return

  title.scrollIntoView({ behavior: 'smooth', block: 'start' })
  if (shouldFocus) {
    title.focus({ preventScroll: true })
  }
}
