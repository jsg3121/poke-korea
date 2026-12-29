import { PokemonType } from '~/graphql/typeGenerated'
import { GoRaidRank } from '~/components/go/pokemon/GoRaidRankList.component'
import { GO_RAID_RANK_LIMIT } from '~/containers/go/shared/go.constants'
import { getRaidAttackers } from '~/containers/go/shared/goCalc.module'
import { buildGoRaidPath } from '~/containers/go/shared/goPath.module'

import { getGoMoveName } from './goMoves.util'

/**
 * 폼이 레이드 공격 순위 상한 안에 든 타입을 순위가 높은 순으로 돌려준다.
 *
 * @param formId - GoForm.id
 * @param isShadow - 그림자 순위를 찾을지 여부
 */
export const getGoRaidRanks = (
  formId: string,
  isShadow: boolean,
): Array<GoRaidRank> =>
  Object.values(PokemonType)
    .flatMap((type) => {
      const attackers = getRaidAttackers(type).slice(0, GO_RAID_RANK_LIMIT)
      const index = attackers.findIndex(
        (attacker) =>
          attacker.form.id === formId && attacker.isShadow === isShadow,
      )
      if (index === -1) return []

      const { fastMove, chargedMove } = attackers[index]
      return [
        {
          type,
          rank: index + 1,
          href: buildGoRaidPath(type),
          fastMoveName: getGoMoveName(fastMove),
          chargedMoveName: getGoMoveName(chargedMove),
        },
      ]
    })
    .sort((a, b) => a.rank - b.rank)
