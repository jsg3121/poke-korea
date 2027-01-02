import GoInfoCard from './GoInfoCard.component'

interface GoCatchCpEntry {
  label: string
  level: number
  cp: number
}

export interface GoCatchCpInfo {
  entries: ReadonlyArray<GoCatchCpEntry>
  /** 모르면 빈 배열이다 */
  boostedWeatherNames: ReadonlyArray<string>
  /** 보고 있는 폼과 잡는 폼이 같으면 null이다 */
  encounterText: string | null
}

interface GoCatchCpCardProps {
  catchCp: GoCatchCpInfo
  isShadow: boolean
}

const GoCatchCpCard = ({ catchCp, isShadow }: GoCatchCpCardProps) => {
  const { entries, boostedWeatherNames, encounterText } = catchCp

  return (
    <GoInfoCard titleId="go-catch-cp" title="잡을 때 100% CP">
      {encounterText !== null && (
        <p className="mb-3 break-keep text-base leading-relaxed text-primary-1">
          {encounterText}
        </p>
      )}
      <dl
        className={`grid grid-cols-2 gap-2 ${isShadow ? '' : 'desktop:grid-cols-4'}`}
      >
        {entries.map(({ label, level, cp }) => (
          <div
            key={label}
            className="flex min-w-0 flex-col justify-between rounded-xl bg-primary-1/10 px-3 py-2 text-center text-primary-1"
          >
            <dt className="break-keep text-xs desktop:text-sm">
              {label} <span className="block">레벨 {level}</span>
            </dt>
            <dd className="m-0 text-lg font-bold">
              {cp.toLocaleString('ko-KR')}
            </dd>
          </div>
        ))}
      </dl>
      {boostedWeatherNames.length > 0 && (
        <p className="mt-3 break-keep text-base leading-relaxed text-primary-1">
          부스트 날씨: <b>{boostedWeatherNames.join(', ')}</b>
        </p>
      )}
      <ul className="mt-3 flex list-disc flex-col gap-1 break-keep pl-5 text-sm leading-relaxed text-primary-1">
        <li>개체값 15/15/15 기준이에요.</li>
        <li>만날 수 있는 방법은 시기마다 달라요.</li>
        {!isShadow && (
          <li>
            알과 필드 리서치는 트레이너 레벨이 낮으면 CP가 더 낮을 수 있어요.
          </li>
        )}
      </ul>
    </GoInfoCard>
  )
}

export default GoCatchCpCard
