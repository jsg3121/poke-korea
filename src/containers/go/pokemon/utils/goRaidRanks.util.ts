import { GoRaidRankFragment } from '~/graphql/typeGenerated'
import { GoRaidRank } from '~/components/go/pokemon/GoRaidRankList.component'
import { getGoMoveName } from '~/containers/go/shared/goMoveName.module'
import { buildGoRaidPath } from '~/containers/go/shared/goPath.module'

/**
 * API의 레이드 순위를 화면에 필요한 값으로 바꾼다.
 *
 * @param raidRanks - 순위가 높은 순으로 정렬된 목록. 순서를 그대로 유지한다
 */
export const toGoRaidRanks = (
  raidRanks: ReadonlyArray<GoRaidRankFragment>,
): Array<GoRaidRank> =>
  raidRanks.map(({ type, rank, fastMove, chargedMove }) => ({
    type,
    rank,
    href: buildGoRaidPath(type),
    fastMoveName: getGoMoveName(fastMove, type),
    chargedMoveName: getGoMoveName(chargedMove, type),
  }))
