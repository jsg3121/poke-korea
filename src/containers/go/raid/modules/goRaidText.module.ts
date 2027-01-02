import { GoRaidEntry } from '~/components/go/shared/goRaidEntry.types'

/** 요약 문장과 메타데이터에 이름을 적는 상위 순위 수 */
export const GO_RAID_TOP_COUNT = 3

/** 문장에 쓸 이름을 만든다. 그림자면 앞에 "그림자"를 붙인다. */
export const getGoRaidEntryLabel = ({ name, isShadow }: GoRaidEntry): string =>
  isShadow ? `그림자 ${name}` : name

/**
 * 상위 GO_RAID_TOP_COUNT개의 이름을 쉼표로 이어 붙인다.
 *
 * @param entries - 순위 순 목록
 */
export const getGoRaidTopNames = (
  entries: ReadonlyArray<GoRaidEntry>,
): string =>
  entries.slice(0, GO_RAID_TOP_COUNT).map(getGoRaidEntryLabel).join(', ')
