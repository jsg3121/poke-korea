import { PokemonInfoFragment, PokemonType } from '~/graphql/typeGenerated'
import {
  buildTypeDetailPath,
  buildTypeSlug,
  getTypeLabel,
} from '~/modules/typeParams.module'
import LinkButton from '~/components/button/LinkButton.component'
import GoSectionTracker from '~/components/common/GoSectionTracker.component'
import HorizontalScrollList from '~/components/horizontalScrollList/HorizontalScrollList.component'
import IntentLink from '~/components/link/IntentLink.component'
import PokemonCard from '~/components/pokemonCard/PokemonCard.component'
import Tag from '~/components/tag/Tag.component'
import GoTypeMatchupRows from '~/components/typeMatchup/GoTypeMatchupRows.component'

import {
  buildGoTypeDetailContent,
  GoTypeCombo,
} from './modules/goTypeDetail.module'

const MAX_COMBOS = 3

const RELATED_GO_TYPES: ReadonlyArray<PokemonType> = [
  PokemonType.PSYCHIC,
  PokemonType.FAIRY,
  PokemonType.ELECTRIC,
  PokemonType.FIGHTING,
]

interface TypeDetailGoProps {
  pokemonType: PokemonType
  pokemons: Array<PokemonInfoFragment>
}

const ComboList = ({
  pokemonType,
  title,
  description,
  multiplierLabel,
  combos,
}: {
  pokemonType: PokemonType
  title: string
  description: string
  multiplierLabel: string
  combos: Array<GoTypeCombo>
}) => {
  if (combos.length === 0) return null

  return (
    <div>
      <p className="flex items-center gap-2 text-sm font-bold text-primary-1 desktop:text-base">
        {title}
        <span className="rounded-md border border-solid border-primary-2 px-1.5 text-2xs font-semibold text-primary-1 desktop:text-xs">
          예시
        </span>
      </p>
      <p className="mb-3 mt-1 text-xs text-primary-1 desktop:text-sm">
        {description}
      </p>
      <ul className="flex flex-col gap-3">
        {combos.slice(0, MAX_COMBOS).map(({ partner, attackers, reason }) => (
          <li key={partner}>
            <p className="flex flex-wrap items-center gap-1.5 text-sm text-primary-1">
              <span className="flex gap-1">
                <Tag type={pokemonType} />
                <Tag type={partner} />
              </span>
              <span>포켓몬은</span>
              {attackers.map((type) => (
                <Tag key={type} type={type} />
              ))}
              <span>공격을 {multiplierLabel}로 받아요</span>
            </p>
            {reason && (
              <p className="mt-1 text-xs text-primary-1 desktop:text-sm">
                {reason}
              </p>
            )}
          </li>
        ))}
      </ul>
    </div>
  )
}

const TypeDetailGo = ({ pokemonType, pokemons }: TypeDetailGoProps) => {
  const label = getTypeLabel(pokemonType)
  const content = buildGoTypeDetailContent(pokemonType)
  const hasImmunity =
    content.defenseImmuneTypes.length > 0 ||
    content.attackImmuneTypes.length > 0
  const relatedTypes = RELATED_GO_TYPES.filter(
    (type) => type !== pokemonType,
  ).slice(0, 3)

  return (
    <section
      aria-labelledby="type-detail-go"
      className="w-full pt-10 desktop:pt-14"
    >
      <GoSectionTracker
        source="detail_section"
        types={buildTypeSlug(pokemonType)}
      >
        <h2
          id="type-detail-go"
          className="mb-2 text-xl font-semibold leading-tight text-primary-4 desktop:text-3xl"
        >
          포켓몬고 {label} 타입 약점과 배율
          <span
            aria-hidden="true"
            className="ml-2 inline-block rounded-md border border-dashed border-primary-3 px-1.5 align-middle text-xs font-semibold text-primary-3"
          >
            GO
          </span>
        </h2>
        <p className="mb-4 text-base leading-relaxed text-primary-3">
          {content.summary}
        </p>

        <div className="rounded-2xl border-2 border-dashed border-primary-3 bg-primary-4 p-5 desktop:p-8">
          <div className="grid grid-cols-1 gap-6 desktop:grid-cols-2 desktop:gap-8">
            <GoTypeMatchupRows
              title={`포켓몬고에서 ${label} 타입이 받는 데미지`}
              groups={content.defense}
            />
            <GoTypeMatchupRows
              title={`포켓몬고에서 ${label} 타입이 주는 데미지`}
              groups={content.attack}
            />
          </div>
          <p className="mt-5 rounded-xl border border-dashed border-primary-2 p-3 text-sm leading-relaxed text-primary-1">
            {hasImmunity
              ? '포켓몬고에는 효과 없음이 없어요. 본편에서 0배인 상성도 0.39배(정확히 0.390625배)로 들어가요.'
              : '포켓몬고는 타입 관계가 본편과 같고 배율만 달라요. 2배는 1.6배, 0.5배는 0.625배가 돼요.'}
          </p>
        </div>

        {(content.doubleWeakCombos.length > 0 ||
          content.quarterResistCombos.length > 0) && (
          <div className="mt-6">
            <h3 className="mb-2 text-lg font-semibold text-primary-4 desktop:text-xl">
              포켓몬고 {label} 복합 타입 배율
            </h3>
            <p className="mb-4 text-sm text-primary-3">
              {label} 타입이 다른 타입과 함께 있는 포켓몬이 공격을 받을 때,
              배율이 가장 크게 바뀌는 경우예요.
            </p>
            <div className="grid grid-cols-1 gap-6 rounded-2xl bg-primary-4 p-5 desktop:grid-cols-2 desktop:gap-8 desktop:p-8">
              <ComboList
                pokemonType={pokemonType}
                title="약점이 겹쳐 2.56배로 받는 조합"
                description="두 타입이 모두 약한 공격이라 1.6배 × 1.6배가 돼요 (본편은 4배)"
                multiplierLabel="2.56배"
                combos={content.doubleWeakCombos}
              />
              <ComboList
                pokemonType={pokemonType}
                title="0.24배까지 줄여 받는 조합"
                description="본편 무효(GO 0.39배)와 반감(0.625배)이 겹쳐요 (본편은 0배)"
                multiplierLabel="0.24배"
                combos={content.quarterResistCombos}
              />
            </div>
          </div>
        )}

        {pokemons.length > 0 && (
          <div className="mt-6">
            <h3 className="mb-3 text-lg font-semibold text-primary-4 desktop:text-xl">
              다른 {label} 타입 포켓몬
            </h3>
            <HorizontalScrollList aria-label={`다른 ${label} 타입 포켓몬 목록`}>
              {pokemons.map((pokemon) => (
                <PokemonCard
                  key={pokemon.id}
                  pokemonData={pokemon}
                  variant="pokedex"
                />
              ))}
            </HorizontalScrollList>
            <div className="mt-4">
              <LinkButton
                href={`/list?type=${pokemonType}`}
                variant="secondary"
                showArrow
              >
                {label} 타입 포켓몬 전체 보기
              </LinkButton>
            </div>
          </div>
        )}

        <div className="mt-6">
          <p className="mb-2 text-sm font-semibold text-primary-3">
            다른 타입의 포켓몬고 배율
          </p>
          <ul className="flex flex-wrap gap-2">
            {relatedTypes.map((type) => (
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
            포켓몬고 {label} 타입 자주 묻는 질문
          </h3>
          <div className="flex flex-col gap-2">
            {content.faq.map(({ question, answer }) => (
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
      </GoSectionTracker>
    </section>
  )
}

export default TypeDetailGo
