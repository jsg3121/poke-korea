import InfoTip from '~/components/common/InfoTip.component'

const TIP_TEXT = '체력(HP)은 성격 보정을 받지 않아요'

const DetailHpNatureTip = () => {
  return (
    <InfoTip
      text={TIP_TEXT}
      buttonLabel="성격 보정 안내"
      className="absolute right-0 top-1/2 z-10 -translate-y-1/2"
      tipClassName="absolute right-0 top-full -mt-2 w-max desktop:mt-0 max-w-56"
    />
  )
}

export default DetailHpNatureTip
