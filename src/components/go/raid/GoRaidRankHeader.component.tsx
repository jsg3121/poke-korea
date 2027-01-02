import { GO_RAID_RANK_GRID } from './goRaidRank.constants'

const GoRaidRankHeader = () => {
  return (
    <div
      aria-hidden="true"
      className={`hidden py-2 text-xs font-semibold text-primary-3 ${GO_RAID_RANK_GRID}`}
    >
      <span className="text-center">순위</span>
      <span className="text-center">이미지</span>
      <span>포켓몬</span>
      <span>노말 어택</span>
      <span>스페셜 어택</span>
      <span className="text-right">DPS</span>
      <span className="text-right">1위 대비</span>
    </div>
  )
}

export default GoRaidRankHeader
