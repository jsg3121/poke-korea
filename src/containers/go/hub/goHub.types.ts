import { GoForm } from '../shared/goPokemon.types'

export type GoHubPokemon = Pick<GoForm, 'number' | 'name' | 'imageCode'>
