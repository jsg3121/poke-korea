import { PokemonType } from '~/graphql/typeGenerated'
import { buildTypeDetailPath, getTypeLabel } from '~/modules/typeParams.module'
import IntentLink from '~/components/link/IntentLink.component'

const SCALAR_ROWS: ReadonlyArray<{
  relation: string
  mainSeries: string
  go: string
}> = [
  { relation: '효과가 굉장함', mainSeries: '2배', go: '1.6배' },
  { relation: '효과가 별로', mainSeries: '0.5배', go: '0.625배' },
  {
    relation: '효과 없음',
    mainSeries: '0배',
    go: '0.39배 (0.390625배)',
  },
]

const COMBO_ROWS: ReadonlyArray<{
  combo: string
  mainSeries: string
  go: string
}> = [
  { combo: '약점 × 약점', mainSeries: '4배', go: '2.56배' },
  { combo: '약점 × 반감', mainSeries: '1배', go: '1배' },
  { combo: '반감 × 반감', mainSeries: '0.25배', go: '0.39배' },
  { combo: '약점 × 효과 없음', mainSeries: '0배', go: '0.625배' },
  { combo: '반감 × 효과 없음', mainSeries: '0배', go: '0.24배' },
]

const POPULAR_GO_TYPES: ReadonlyArray<PokemonType> = [
  PokemonType.PSYCHIC,
  PokemonType.FAIRY,
  PokemonType.ELECTRIC,
]

const FAQ: ReadonlyArray<{ question: string; answer: string }> = [
  {
    question: '포켓몬고 상성은 본가와 다른가요?',
    answer:
      '어떤 타입이 약점이고 반감인지는 본가와 같고, 배율만 달라요. 본가 2배는 1.6배, 0.5배는 0.625배가 돼요.',
  },
  {
    question: '포켓몬고에도 효과가 없는 상성이 있나요?',
    answer:
      '없어요. 본가에서 효과가 없는 상성(예: 노말 공격 → 고스트 타입)도 포켓몬고에서는 0.39배(0.390625배)로 들어가요.',
  },
  {
    question: '포켓몬고에서 이중 약점은 몇 배인가요?',
    answer:
      '두 타입이 모두 약한 공격은 1.6배 × 1.6배 = 2.56배예요. 본가의 4배보다 작아요.',
  },
]

const TH_CLASS =
  'border-b border-solid border-primary-3 px-2 py-2 text-center text-xs font-bold text-primary-1 desktop:px-3 desktop:text-sm'
const TD_CLASS =
  'border-b border-solid border-primary-3/50 px-2 py-2 text-left text-xs text-primary-1 desktop:px-3 desktop:text-sm'

const TypeEffectivenessGoGuide = () => {
  return (
    <section
      aria-labelledby="type-effectiveness-go"
      className="w-full pt-10 desktop:pt-14"
    >
      <h2
        id="type-effectiveness-go"
        className="mb-2 text-xl font-semibold leading-tight text-primary-4 desktop:text-3xl"
      >
        포켓몬고 타입 상성표와 데미지 배율
      </h2>
      <p className="mb-4 text-base leading-relaxed text-primary-3">
        포켓몬고는 타입 관계가 본가와 같고 배율만 달라요. 효과가 굉장하면 1.6배,
        별로면 0.625배이고, 본가에서 효과가 없는 상성도 0.39배로 들어가요.
      </p>

      <div className="grid grid-cols-1 gap-6 rounded-2xl border-2 border-dashed border-primary-3 bg-primary-4 p-5 desktop:grid-cols-2 desktop:gap-8 desktop:p-8">
        <div>
          <h3 className="mb-3 text-base font-bold text-primary-1 desktop:text-lg">
            포켓몬고 배율 한눈에 보기
          </h3>
          <table className="w-full border-collapse">
            <thead>
              <tr>
                <th scope="col" className={TH_CLASS}>
                  상성
                </th>
                <th scope="col" className={TH_CLASS}>
                  본가
                </th>
                <th scope="col" className={TH_CLASS}>
                  포켓몬고
                </th>
              </tr>
            </thead>
            <tbody>
              {SCALAR_ROWS.map((row) => (
                <tr key={row.relation}>
                  <th scope="row" className={`${TD_CLASS} font-semibold`}>
                    {row.relation}
                  </th>
                  <td className={TD_CLASS}>{row.mainSeries}</td>
                  <td className={`${TD_CLASS} font-bold`}>{row.go}</td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>

        <div>
          <h3 className="mb-3 text-base font-bold text-primary-1 desktop:text-lg">
            본가와 포켓몬고 상성은 무엇이 다른가요?
          </h3>
          <table className="w-full border-collapse">
            <thead>
              <tr>
                <th scope="col" className={TH_CLASS}>
                  복합 타입 조합
                </th>
                <th scope="col" className={TH_CLASS}>
                  본가
                </th>
                <th scope="col" className={TH_CLASS}>
                  포켓몬고
                </th>
              </tr>
            </thead>
            <tbody>
              {COMBO_ROWS.map((row) => (
                <tr key={row.combo}>
                  <th scope="row" className={`${TD_CLASS} font-semibold`}>
                    {row.combo}
                  </th>
                  <td className={TD_CLASS}>{row.mainSeries}</td>
                  <td className={`${TD_CLASS} font-bold`}>{row.go}</td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </div>

      <div className="mt-6">
        <p className="mb-2 text-sm font-semibold text-primary-3">
          타입별 포켓몬고 약점 보기
        </p>
        <ul className="flex flex-wrap gap-2">
          {POPULAR_GO_TYPES.map((type) => (
            <li key={type}>
              <IntentLink
                href={buildTypeDetailPath(type)}
                className="flex min-h-touch items-center rounded-2xl border border-solid border-primary-3 px-3 text-sm font-semibold text-primary-4 transition-colors hover:border-primary-4 hover:bg-primary-2 focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-primary-4"
              >
                {getTypeLabel(type)} 타입
              </IntentLink>
            </li>
          ))}
        </ul>
      </div>

      <div className="mt-6">
        <h3 className="mb-3 text-lg font-semibold text-primary-4 desktop:text-xl">
          포켓몬고 상성 자주 묻는 질문
        </h3>
        <div className="flex flex-col gap-2">
          {FAQ.map(({ question, answer }) => (
            <details
              key={question}
              className="rounded-xl border border-solid border-primary-3 p-4"
            >
              <summary className="cursor-pointer rounded-md text-base font-semibold text-primary-4 focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-primary-4">
                {question}
              </summary>
              <p className="mt-2 text-sm leading-relaxed text-primary-3">
                {answer}
              </p>
            </details>
          ))}
        </div>
      </div>
    </section>
  )
}

export default TypeEffectivenessGoGuide
