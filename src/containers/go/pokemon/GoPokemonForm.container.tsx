import { GoPokemonFormFragment } from '~/graphql/typeGenerated'
import { getImageSrc } from '~/modules/image.module'
import { getTypeLabel } from '~/modules/typeParams.module'
import GoMoveTable from '~/components/go/pokemon/GoMoveTable.component'
import GoRaidRankList from '~/components/go/pokemon/GoRaidRankList.component'
import Image from '~/components/Image.component'
import StatBar from '~/components/statBar/StatBar.component'
import Tag from '~/components/tag/Tag.component'
import { GO_RAID_RANK_LIMIT } from '~/containers/go/shared/go.constants'

import GoPokemonShadow from './GoPokemonShadow.container'
import { getGoMoveRows } from './utils/goMoves.util'
import { toGoRaidRanks } from './utils/goRaidRanks.util'

const SUB_HEADING_CLASS =
  'mb-3 text-lg font-bold leading-tight text-primary-1 desktop:text-xl'

interface GoPokemonFormProps {
  form: GoPokemonFormFragment
  isFirst: boolean
}

const GoPokemonForm = ({ form, isFirst }: GoPokemonFormProps) => {
  const headingId = `go-form-${form.id}`
  const typeText = form.types.map(getTypeLabel).join('/')
  const stats = [
    { label: '공격', value: form.attack },
    { label: '방어', value: form.defense },
    { label: '체력', value: form.stamina },
  ]
  const maxCps = [
    { level: 50, value: form.maxCpLevel50 },
    { level: 40, value: form.maxCpLevel40 },
  ]

  return (
    <section
      aria-labelledby={headingId}
      className="flex w-full flex-col gap-6 rounded-2xl bg-primary-4 p-4 desktop:gap-8 desktop:p-6"
    >
      <div className="flex flex-col items-center gap-4 desktop:flex-row desktop:gap-8">
        <div className="shrink-0">
          <Image
            src={getImageSrc({ imageCode: form.imageCode, isShiny: false })}
            alt={`${typeText} 타입 포켓몬 ${form.name}의 이미지`}
            width="10rem"
            height="10rem"
            imageSize={{ width: 160, height: 160 }}
            loading={isFirst ? 'eager' : 'lazy'}
            className="h-full w-full object-contain"
          />
        </div>

        <div className="w-full min-w-0 flex-1">
          <h2
            id={headingId}
            className="text-center text-xl font-bold leading-tight text-primary-1 desktop:text-left desktop:text-3xl"
          >
            {form.name}
          </h2>
          <ul
            aria-label="타입"
            className="mt-2 flex justify-center gap-1 desktop:justify-start"
          >
            {form.types.map((type) => (
              <li key={type}>
                <Tag type={type} />
              </li>
            ))}
          </ul>

          <dl className="mt-4 grid grid-cols-2 gap-2">
            {maxCps.map(({ level, value }) => (
              <div
                key={level}
                className="rounded-xl bg-primary-1 px-3 py-2 text-center text-primary-4"
              >
                <dt className="text-xs desktop:text-sm">
                  최대 CP (레벨 {level})
                </dt>
                <dd className="m-0 text-xl font-bold desktop:text-2xl">
                  {value.toLocaleString('ko-KR')}
                </dd>
              </div>
            ))}
          </dl>
          <p className="mt-1 text-center text-xs text-primary-1 desktop:text-left">
            개체값 15/15/15 기준이에요.
          </p>
        </div>
      </div>

      <div>
        <h3 className={SUB_HEADING_CLASS}>능력치</h3>
        <StatBar stats={stats} showTotal={false} animated={false} />
      </div>

      <div>
        <h3 className={SUB_HEADING_CLASS}>배우는 기술</h3>
        <div className="grid grid-cols-1 items-start gap-4 desktop:grid-cols-2">
          <GoMoveTable
            title="노말 어택"
            caption={`${form.name} 노말 어택 목록 (레이드·체육관 기준)`}
            moves={getGoMoveRows(
              form.moves.fastMoves,
              form.moves.legacyMoveIds,
            )}
          />
          <GoMoveTable
            title="스페셜 어택"
            caption={`${form.name} 스페셜 어택 목록 (레이드·체육관 기준)`}
            moves={getGoMoveRows(
              form.moves.chargedMoves,
              form.moves.legacyMoveIds,
            )}
          />
        </div>
      </div>

      <div>
        <h3 className={SUB_HEADING_CLASS}>레이드 티어</h3>
        <GoRaidRankList
          ranks={toGoRaidRanks(form.raidRanks)}
          rankLimit={GO_RAID_RANK_LIMIT}
        />
      </div>

      {form.shadow && <GoPokemonShadow form={form} shadow={form.shadow} />}
    </section>
  )
}

export default GoPokemonForm
