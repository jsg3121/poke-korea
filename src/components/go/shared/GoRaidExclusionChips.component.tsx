import Chip from '~/components/chip/Chip.component'

interface GoRaidExclusionChipsProps {
  label: string
  className: string
  isShadowExcluded: boolean
  isMegaExcluded: boolean
  onClickShadowFilter: () => void
  onClickMegaFilter: () => void
}

const GoRaidExclusionChips = ({
  label,
  className,
  isShadowExcluded,
  isMegaExcluded,
  onClickShadowFilter,
  onClickMegaFilter,
}: GoRaidExclusionChipsProps) => (
  <div role="group" aria-label={label} className={className}>
    <Chip
      label="그림자 제외"
      clickable
      active={isShadowExcluded}
      onClick={onClickShadowFilter}
    />
    <Chip
      label="메가 제외"
      clickable
      active={isMegaExcluded}
      onClick={onClickMegaFilter}
    />
  </div>
)

export default GoRaidExclusionChips
