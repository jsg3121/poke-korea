import { PokemonType } from '~/graphql/typeGenerated'

/** 이 타입 공격이 약점인 타입이 있는지 확인한다. 노말만 없다. */
export const hasWeakTarget = (type: PokemonType): boolean =>
  type !== PokemonType.NORMAL
