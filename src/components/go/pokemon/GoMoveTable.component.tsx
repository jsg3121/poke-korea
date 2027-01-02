import { PokemonType } from '~/graphql/typeGenerated'
import GoBadge from '~/components/go/shared/GoBadge.component'
import Tag from '~/components/tag/Tag.component'

const HEADER_CELL_CLASS =
  'break-keep bg-primary-1/5 px-1.5 py-2 text-right align-middle text-xs font-semibold text-primary-2 first:rounded-l-lg last:rounded-r-lg desktop:px-2'

const BODY_CELL_CLASS =
  'border-b border-solid border-primary-2 px-1.5 py-2 text-right align-middle text-sm text-primary-1 group-last:border-b-0 desktop:px-2 desktop:py-2.5'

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
  caption: string
  moves: ReadonlyArray<GoMoveRow>
}

const GoMoveTable = ({ caption, moves }: GoMoveTableProps) => {
  return (
    <table className="w-full border-separate border-spacing-0">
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
            <span className="inline-block">시간</span>
            <span className="inline-block">(초)</span>
          </th>
          <th scope="col" className={HEADER_CELL_CLASS}>
            에너지
          </th>
        </tr>
      </thead>
      <tbody>
        {moves.map((move) => (
          <tr key={move.id} className="group">
            <th
              scope="row"
              className={`${BODY_CELL_CLASS} !text-left font-bold`}
            >
              {move.name} {move.isLegacy && <GoBadge label="레거시" />}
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
  )
}

export default GoMoveTable
