import { PokemonType } from '~/graphql/typeGenerated'
import { parseTypeSlug, TYPE_SLUGS } from '~/modules/typeParams.module'

/**
 * 경로의 타입 슬러그를 읽는다.
 *
 * @remarks
 * parseTypeSlug는 일반 객체를 조회해 `constructor` 같은 상속 속성 이름에도 값을
 * 돌려주므로, 타입 슬러그인지 먼저 확인한다.
 *
 * @returns 18개 타입이 아니면 undefined
 */
export const parseGoRaidTypeSlug = (slug: string): PokemonType | undefined =>
  TYPE_SLUGS.includes(slug) ? parseTypeSlug(slug) : undefined
