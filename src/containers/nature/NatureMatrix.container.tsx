import {
  NATURE_STAT_LABEL,
  NATURE_STAT_ORDER,
  NatureKey,
  NATURES,
} from './shared/nature.constants'

const NATURE_MATRIX: ReadonlyArray<ReadonlyArray<NatureKey>> = [
  ['hardy', 'lonely', 'adamant', 'naughty', 'brave'],
  ['bold', 'docile', 'impish', 'lax', 'relaxed'],
  ['modest', 'mild', 'bashful', 'rash', 'quiet'],
  ['calm', 'gentle', 'careful', 'quirky', 'sassy'],
  ['timid', 'hasty', 'jolly', 'naive', 'serious'],
]

const HEADER_CELL_CLASS =
  'relative h-12 min-w-20 whitespace-nowrap border-b border-r border-solid border-primary-2 bg-primary-3 px-2 text-center align-middle text-xs text-primary-1 desktop:h-14 desktop:text-base'

const NatureMatrix = () => {
  return (
    <section
      className="w-full pt-8 desktop:pt-10"
      aria-labelledby="nature-matrix"
    >
      <h2
        id="nature-matrix"
        className="mb-3 text-xl desktop:text-3xl font-semibold text-primary-4 leading-tight"
      >
        포켓몬 성격별 능력치 보정표
      </h2>
      <p className="mb-3 text-sm text-primary-3">
        ※ 세로(행)가 상승 능력치, 가로(열)가 하락 능력치예요.
      </p>
      <p
        aria-hidden="true"
        className="mb-2 text-xs text-primary-3 desktop:hidden"
      >
        ← 옆으로 밀어서 전체 보기 →
      </p>

      <div
        tabIndex={0}
        role="group"
        aria-label="포켓몬 성격별 능력치 보정표, 가로로 스크롤할 수 있어요"
        className="w-full overflow-x-auto overflow-y-hidden rounded-2xl border border-solid border-primary-3 focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-primary-4"
      >
        <table className="w-full border-separate border-spacing-0 bg-primary-4">
          <caption className="sr-only">
            포켓몬 성격 25종 능력치 보정표. 행은 상승 능력치, 열은 하락 능력치
          </caption>
          <thead>
            <tr>
              <td className="sticky left-0 z-10 min-w-20 whitespace-nowrap border-b border-r border-solid border-primary-2 bg-primary-2 p-1 text-center text-2xs leading-tight text-white desktop:min-w-24 desktop:text-xs">
                <span aria-hidden="true" className="block">
                  하락 ▼ →
                </span>
                <span aria-hidden="true" className="block">
                  상승 ▲ ↓
                </span>
              </td>
              {NATURE_STAT_ORDER.map((stat) => (
                <th
                  key={`col-${stat}`}
                  scope="col"
                  className={HEADER_CELL_CLASS}
                >
                  <span aria-hidden="true">▼ </span>
                  <span className="sr-only">하락 </span>
                  {NATURE_STAT_LABEL[stat]}
                </th>
              ))}
            </tr>
          </thead>
          <tbody>
            {NATURE_MATRIX.map((row, rowIndex) => {
              const increasedStat = NATURE_STAT_ORDER[rowIndex]
              if (!increasedStat) return null

              return (
                <tr key={`row-${increasedStat}`}>
                  <th
                    scope="row"
                    className="sticky left-0 z-10 h-12 min-w-20 whitespace-nowrap border-b border-r border-solid border-primary-3 bg-primary-2 px-1 text-center align-middle text-xs text-white desktop:h-14 desktop:min-w-24 desktop:text-base"
                  >
                    <span aria-hidden="true">▲ </span>
                    <span className="sr-only">상승 </span>
                    {NATURE_STAT_LABEL[increasedStat]}
                  </th>
                  {row.map((natureKey) => {
                    const nature = NATURES[natureKey]
                    const isNeutral = nature.increased === null

                    return (
                      <td
                        key={natureKey}
                        className={`h-12 min-w-20 border-b border-r border-solid border-primary-3/50 px-2 text-center align-middle text-xs text-primary-1 desktop:h-14 desktop:text-base ${
                          isNeutral ? 'bg-primary-3 font-semibold' : ''
                        }`}
                      >
                        {nature.name}
                        {isNeutral && (
                          <span className="block text-2xs font-normal desktop:text-xs">
                            무보정
                          </span>
                        )}
                      </td>
                    )
                  })}
                </tr>
              )
            })}
          </tbody>
        </table>
      </div>
    </section>
  )
}

export default NatureMatrix
