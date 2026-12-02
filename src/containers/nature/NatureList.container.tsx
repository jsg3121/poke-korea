import { NATURE_STAT_LABEL, NATURES } from './shared/nature.constants'

const HEADER_CELL_CLASS =
  'h-10 break-keep border-b border-solid border-primary-2 bg-primary-3 px-3 text-left align-middle text-xs text-primary-1 desktop:text-sm'

const BODY_CELL_CLASS =
  'h-10 border-b border-solid border-primary-3/50 px-3 align-middle text-base text-primary-1'

const NatureList = () => {
  return (
    <section
      className="w-full pt-8 desktop:pt-10"
      aria-labelledby="nature-list"
    >
      <h2
        id="nature-list"
        className="mb-3 text-xl desktop:text-3xl font-semibold text-primary-4 leading-tight"
      >
        성격 이름으로 찾기
      </h2>

      <div className="w-full overflow-hidden rounded-2xl border border-solid border-primary-3">
        <table className="w-full border-separate border-spacing-0 bg-primary-4">
          <caption className="sr-only">포켓몬 성격 25종 목록</caption>
          <thead>
            <tr>
              <th scope="col" className={HEADER_CELL_CLASS}>
                성격
              </th>
              <th scope="col" className={HEADER_CELL_CLASS}>
                <span aria-hidden="true">▲ </span>상승 능력치
              </th>
              <th scope="col" className={HEADER_CELL_CLASS}>
                <span aria-hidden="true">▼ </span>하락 능력치
              </th>
            </tr>
          </thead>
          <tbody>
            {Object.entries(NATURES).map(([key, nature]) => {
              const isNeutral = nature.increased === null
              const rowClass = isNeutral ? 'bg-primary-3' : ''

              return (
                <tr key={key} className={rowClass}>
                  <th
                    scope="row"
                    className={`${BODY_CELL_CLASS} whitespace-nowrap text-left font-semibold`}
                  >
                    {nature.name}
                  </th>
                  <td className={BODY_CELL_CLASS}>
                    {nature.increased
                      ? NATURE_STAT_LABEL[nature.increased]
                      : '없음'}
                  </td>
                  <td className={BODY_CELL_CLASS}>
                    {nature.decreased
                      ? NATURE_STAT_LABEL[nature.decreased]
                      : '없음'}
                  </td>
                </tr>
              )
            })}
          </tbody>
        </table>
      </div>
    </section>
  )
}

export default NatureList
