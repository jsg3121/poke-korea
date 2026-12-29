import { createMetadata } from '~/constants/seoMetaData'
import { GO_PATH } from '~/containers/go/shared/goPath.module'

export const GO_HUB_TITLE = '포켓몬고 레이드 티어·최대 CP·추천 기술'

export const GO_HUB_DESCRIPTION =
  '포켓몬고 레이드 티어를 18개 타입별로 확인하세요. 포켓몬 이름으로 검색하면 최대 CP와 능력치, 추천 기술인 노말 어택·스페셜 어택도 바로 찾을 수 있어요.'

export const GO_HUB_META = createMetadata(
  GO_HUB_TITLE,
  GO_HUB_DESCRIPTION,
  GO_PATH,
  '포켓몬고 레이드 티어·최대 CP·추천 기술 - 포케 코리아',
)
