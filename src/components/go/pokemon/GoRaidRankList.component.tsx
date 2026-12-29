import { PokemonType } from '~/graphql/typeGenerated'
import { getTypeLabel } from '~/modules/typeParams.module'
import IntentLink from '~/components/link/IntentLink.component'
import Tag from '~/components/tag/Tag.component'

export interface GoRaidRank {
  type: PokemonType
  rank: number
  href: string
  fastMoveName: string
  chargedMoveName: string
}

interface GoRaidRankListProps {
  ranks: ReadonlyArray<GoRaidRank>
  rankLimit: number
}

const GoRaidRankList = ({ ranks, rankLimit }: GoRaidRankListProps) => {
  if (ranks.length === 0) {
    return (
      <p className="text-base leading-relaxed text-primary-1">
        타입별 레이드 공격 순위 {rankLimit}위 안에 든 타입이 없어요.
      </p>
    )
  }

  return (
    <>
      <p className="mb-2 text-sm leading-relaxed text-primary-1">
        타입별 레이드 공격 순위 {rankLimit}위 안에 든 타입과 추천 기술이에요.
      </p>
      <ul className="grid grid-cols-1 gap-2 desktop:grid-cols-2">
        {ranks.map((item) => (
          <li key={item.type} className="min-w-0">
            <IntentLink
              href={item.href}
              className="flex h-full min-h-touch items-center gap-3 rounded-xl bg-primary-1 px-3 py-2 text-primary-4 transition-colors hover:bg-primary-2 focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-primary-1"
            >
              <span className="sr-only">
                {getTypeLabel(item.type)} 타입 레이드 공격 순위
              </span>
              <span aria-hidden="true" className="shrink-0">
                <Tag type={item.type} />
              </span>
              <strong className="shrink-0 text-base font-bold">
                {item.rank}위
              </strong>
              <span className="min-w-0 flex-1 text-xs leading-relaxed desktop:text-sm">
                {item.fastMoveName} + {item.chargedMoveName}
              </span>
              <span aria-hidden="true">→</span>
            </IntentLink>
          </li>
        ))}
      </ul>
    </>
  )
}

export default GoRaidRankList
