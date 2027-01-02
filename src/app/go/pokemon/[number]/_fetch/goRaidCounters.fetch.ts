import { GetGoRaidCountersDocument } from '~/graphql/gqlGenerated'
import {
  GetGoRaidCountersQuery,
  GetGoRaidCountersQueryVariables,
} from '~/graphql/typeGenerated'
import { initializeApollo } from '~/modules/apolloClient.module'
import { GoRaidEntry } from '~/components/go/shared/goRaidEntry.types'
import { GO_RAID_COUNTER_LIMIT } from '~/containers/go/shared/go.constants'
import { toGoRaidEntry } from '~/containers/go/shared/goRaidEntry.module'
import {
  getVisibleGoRaidEntries,
  GoRaidExclusion,
} from '~/containers/go/shared/goRaidExclusion.module'

const GO_RAID_COUNTER_POOL = 80

const EXCLUSION_CASES: ReadonlyArray<GoRaidExclusion> = [
  { isShadowExcluded: false, isMegaExcluded: false },
  { isShadowExcluded: true, isMegaExcluded: false },
  { isShadowExcluded: false, isMegaExcluded: true },
  { isShadowExcluded: true, isMegaExcluded: true },
]

/**
 * 이 폼이 레이드 보스일 때의 카운터를 순위 순으로 가져온다.
 *
 * @param formId - 보스의 폼 ID. 그림자도 일반 모습의 ID를 쓴다
 * @returns 제외 필터의 어느 조합에서든 화면에 보이는 카운터. 데이터가 없으면 빈 배열
 */
export const fetchGoRaidCounters = async (
  formId: string,
): Promise<Array<GoRaidEntry>> => {
  const { data } = await initializeApollo().query<
    GetGoRaidCountersQuery,
    GetGoRaidCountersQueryVariables
  >({
    query: GetGoRaidCountersDocument,
    variables: { formId, limit: GO_RAID_COUNTER_POOL },
  })

  const entries: Array<GoRaidEntry> = (
    data.getGoRaidCounters?.counters ?? []
  ).map((counter) => ({
    ...toGoRaidEntry(counter),
    survivalSeconds: counter.survivalSeconds,
  }))
  const visibleEntries = new Set(
    EXCLUSION_CASES.flatMap((exclusion) =>
      getVisibleGoRaidEntries(entries, exclusion, GO_RAID_COUNTER_LIMIT),
    ),
  )

  return entries.filter((entry) => visibleEntries.has(entry))
}
