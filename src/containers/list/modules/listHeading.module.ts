import { PokemonFilterInput } from '~/graphql/typeGenerated'
import {
  buildTypeDetailPath,
  getTypeLabel,
  parseTypeSlug,
} from '~/modules/typeParams.module'

interface GenerationInfo {
  region: string
  games: string
  firstNumber: number
  lastNumber: number
  note?: string
}

export interface ListHeading {
  title: string
  description: string
}

export interface TypeDetailLink {
  label: string
  path: string
}

const DEFAULT_HEADING: ListHeading = {
  title: '포켓몬 도감',
  description:
    '1세대부터 9세대까지 모든 포켓몬을 한눈에 확인하세요. 타입·세대·폼 필터로 원하는 포켓몬을 빠르게 찾을 수 있어요.',
}

const GENERATION_INFO: Partial<Record<number, GenerationInfo>> = {
  1: { region: '관동', games: '레드·그린', firstNumber: 1, lastNumber: 151 },
  2: { region: '성도', games: '금·은', firstNumber: 152, lastNumber: 251 },
  3: {
    region: '호연',
    games: '루비·사파이어',
    firstNumber: 252,
    lastNumber: 386,
  },
  4: {
    region: '신오',
    games: '디아루가·펄기아',
    firstNumber: 387,
    lastNumber: 493,
  },
  5: {
    region: '하나',
    games: '블랙·화이트',
    firstNumber: 494,
    lastNumber: 649,
  },
  6: { region: '칼로스', games: 'X·Y', firstNumber: 650, lastNumber: 721 },
  7: { region: '알로라', games: '썬·문', firstNumber: 722, lastNumber: 809 },
  8: {
    region: '가라르',
    games: '소드·실드',
    firstNumber: 810,
    lastNumber: 905,
    note: '히스이지방에서 발견된 포켓몬도 함께 담았어요.',
  },
  9: {
    region: '팔데아',
    games: '스칼렛·바이올렛',
    firstNumber: 906,
    lastNumber: 1025,
  },
}

const formatDexNumber = (value: number): string =>
  String(value).padStart(3, '0')

const hasExtraFilter = (filter: PokemonFilterInput): boolean =>
  [
    filter.name,
    filter.pokemonNumber,
    filter.isMegaEvolution,
    filter.isRegionForm,
    filter.isGigantamax,
    filter.isEvolution,
  ].some((value) => value !== undefined && value !== null)

const getTypeHeading = (rawType: string): ListHeading | null => {
  const pokemonType = parseTypeSlug(rawType.toLowerCase())
  if (!pokemonType) return null

  const label = getTypeLabel(pokemonType)

  return {
    title: `${label} 타입 포켓몬`,
    description: `${label} 타입 포켓몬을 한곳에 모았어요. 카드를 누르면 종족값·기술·진화 정보를 확인할 수 있어요.`,
  }
}

const getGenerationHeading = (generation: number): ListHeading | null => {
  const info = GENERATION_INFO[generation]
  if (!info) return null

  const count = info.lastNumber - info.firstNumber + 1
  const summary = `${info.region}지방이 무대인 ${info.games} 세대의 포켓몬이에요. 전국도감 No.${formatDexNumber(info.firstNumber)}~${formatDexNumber(info.lastNumber)}, 모두 ${count}종이에요.`

  return {
    title: `${generation}세대 포켓몬 (${info.region}지방)`,
    description: info.note ? `${summary} ${info.note}` : summary,
  }
}

/**
 * 도감 목록 필터에 맞는 페이지 제목과 소개를 만든다.
 *
 * @remarks
 * - 타입 하나 또는 세대 하나만 걸린 경우에만 전용 제목을 만든다. 조합 필터는 기본 제목을 쓴다.
 * - URL에서 온 타입·세대 값은 검증 후 사용하고, 알 수 없는 값이면 기본 제목으로 돌아간다.
 *
 * @param filter - 목록 조회에 쓰인 필터
 * @returns 제목과 소개
 */
export const getListHeading = (filter: PokemonFilterInput): ListHeading => {
  if (hasExtraFilter(filter)) return DEFAULT_HEADING

  const types = filter.types ?? []
  const generations = filter.generation ?? []

  if (types.length === 1 && generations.length === 0) {
    return getTypeHeading(types[0]) ?? DEFAULT_HEADING
  }

  if (generations.length === 1 && types.length === 0) {
    return getGenerationHeading(generations[0]) ?? DEFAULT_HEADING
  }

  return DEFAULT_HEADING
}

/**
 * 선택한 타입이 하나일 때 그 타입의 상성 페이지 링크 정보를 만든다.
 *
 * @remarks
 * 세대·폼 같은 다른 필터가 함께 걸려 있어도 만든다. 타입이 둘 이상이면 대응하는 상성 페이지가 없어 만들지 않는다.
 *
 * @param filter - 목록 조회에 쓰인 필터
 * @returns 타입 이름과 상성 페이지 경로. 조건에 맞지 않으면 null
 */
export const getTypeDetailLink = (
  filter: PokemonFilterInput,
): TypeDetailLink | null => {
  const types = filter.types ?? []
  if (types.length !== 1) return null

  const pokemonType = parseTypeSlug(types[0].toLowerCase())
  if (!pokemonType) return null

  return {
    label: getTypeLabel(pokemonType),
    path: buildTypeDetailPath(pokemonType),
  }
}
