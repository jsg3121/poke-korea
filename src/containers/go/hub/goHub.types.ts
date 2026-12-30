import { GoPokemonListItemFragment } from '~/graphql/typeGenerated'

export type GoHubPokemon = Pick<
  GoPokemonListItemFragment,
  'number' | 'name' | 'imageCode'
>
