import { GetGoRaidCountersDocument } from '~/graphql/gqlGenerated'
import {
  GetGoRaidCountersQuery,
  GetGoRaidCountersQueryVariables,
} from '~/graphql/typeGenerated'
import { initializeApollo } from '~/modules/apolloClient.module'
import { GoRaidEntry } from '~/components/go/raid/goRaidEntry.types'
import { toGoRaidEntry } from '~/containers/go/raid/modules/goRaidEntry.module'

const GO_RAID_COUNTER_POOL = 80

/**
 * 이 폼이 레이드 보스일 때의 카운터를 순위 순으로 가져온다.
 *
 * @param formId - 보스의 폼 ID. 그림자도 일반 모습의 ID를 쓴다
 * @returns 데이터가 없으면 빈 배열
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

  return (data.getGoRaidCounters?.counters ?? []).map((counter) => ({
    ...toGoRaidEntry(counter),
    survivalSeconds: counter.survivalSeconds,
  }))
}
