import { PokemonType } from '~/graphql/typeGenerated'
import Tag from '~/components/tag/Tag.component'

const HEADER_CELL_CLASS =
  'h-9 border-b border-solid border-primary-2 bg-primary-3 px-1.5 text-right align-middle text-xs text-primary-1 desktop:px-3 desktop:text-sm'

const BODY_CELL_CLASS =
  'h-10 border-b border-solid border-primary-3/50 px-1.5 py-1 text-right align-middle text-base text-primary-1 desktop:px-3'

export interface GoMoveRow {
  id: string
  name: string
  /** 개체마다 타입이 다른 기술이면 null */
  type: PokemonType | null
  power: number
  seconds: number
  energy: number
  isLegacy: boolean
}

interface GoMoveTableProps {
  title: string
  caption: string
  moves: ReadonlyArray<GoMoveRow>
}

const GoMoveTable = ({ title, caption, moves }: GoMoveTableProps) => {
  return (
    <div className="min-w-0">
      <h4 className="mb-2 text-base font-semibold text-primary-1">{title}</h4>
      <div className="w-full overflow-hidden rounded-xl border border-solid border-primary-3">
        <table className="w-full border-separate border-spacing-0 bg-white-1">
          <caption className="sr-only">{caption}</caption>
          <thead>
            <tr>
              <th scope="col" className={`${HEADER_CELL_CLASS} !text-left`}>
                기술
              </th>
              <th scope="col" className={`${HEADER_CELL_CLASS} !text-left`}>
                타입
              </th>
              <th scope="col" className={HEADER_CELL_CLASS}>
                위력
              </th>
              <th scope="col" className={HEADER_CELL_CLASS}>
                시간(초)
              </th>
              <th scope="col" className={HEADER_CELL_CLASS}>
                에너지
              </th>
            </tr>
          </thead>
          <tbody>
            {moves.map((move) => (
              <tr key={move.id}>
                <th
                  scope="row"
                  className={`${BODY_CELL_CLASS} !text-left font-semibold`}
                >
                  {move.name}
                  {move.isLegacy && (
                    <span className="ml-1 inline-block whitespace-nowrap rounded-lg bg-primary-1 px-1.5 py-0.5 text-2xs font-semibold text-primary-4">
                      레거시
                    </span>
                  )}
                </th>
                <td className={`${BODY_CELL_CLASS} !text-left`}>
                  {move.type ? (
                    <Tag type={move.type} />
                  ) : (
                    <span className="text-xs">개체마다 다름</span>
                  )}
                </td>
                <td className={BODY_CELL_CLASS}>{move.power}</td>
                <td className={BODY_CELL_CLASS}>{move.seconds}</td>
                <td className={BODY_CELL_CLASS}>{move.energy}</td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>
    </div>
  )
}

export default GoMoveTable
