/** 서버 컴포넌트에서만 import한다 — 클라이언트에서 쓰면 전체 JSON이 번들에 들어간다. */
import { PokemonType } from '~/graphql/typeGenerated'

import metaJson from '../../../../data/go/meta.json'
import movesJson from '../../../../data/go/moves.json'
import pokemonJson from '../../../../data/go/pokemon.json'
import { GoDataMeta, GoForm, GoMove } from './goPokemon.types'

interface RawGoForm extends Omit<GoForm, 'kind' | 'types'> {
  kind: string
  types: Array<string>
}

interface RawGoMove extends Omit<GoMove, 'kind' | 'type'> {
  kind: string
  type: string
}

const RAW_FORMS: ReadonlyArray<RawGoForm> = pokemonJson

const RAW_MOVES: ReadonlyArray<RawGoMove> = movesJson

const isPokemonType = (value: string): value is PokemonType =>
  Object.values<string>(PokemonType).includes(value)

const isFormKind = (value: string): value is GoForm['kind'] =>
  value === 'base' || value === 'mega' || value === 'region' || value === 'form'

const isMoveKind = (value: string): value is GoMove['kind'] =>
  value === 'fast' || value === 'charged'

const toPokemonType = (value: string): PokemonType => {
  if (!isPokemonType(value)) {
    throw new Error(`알 수 없는 포켓몬 타입: ${value}`)
  }
  return value
}

const toGoForm = (raw: RawGoForm): GoForm => {
  const { kind, types } = raw
  if (!isFormKind(kind)) {
    throw new Error(`알 수 없는 폼 종류: ${raw.id} (${kind})`)
  }
  return { ...raw, kind, types: types.map(toPokemonType) }
}

const toGoMove = (raw: RawGoMove): GoMove => {
  const { kind, type } = raw
  if (!isMoveKind(kind)) {
    throw new Error(`알 수 없는 기술 종류: ${raw.id} (${kind})`)
  }
  return { ...raw, kind, type: toPokemonType(type) }
}

const GO_FORMS: ReadonlyArray<GoForm> = RAW_FORMS.map(toGoForm)

const FORMS_BY_NUMBER = GO_FORMS.reduce((formsByNumber, form) => {
  const siblings = formsByNumber.get(form.number)
  if (siblings) {
    siblings.push(form)
  } else {
    formsByNumber.set(form.number, [form])
  }
  return formsByNumber
}, new Map<number, Array<GoForm>>())

const MOVES_BY_ID: ReadonlyMap<string, GoMove> = new Map(
  RAW_MOVES.map((raw) => [raw.id, toGoMove(raw)]),
)

/** 모든 폼을 도감번호 순으로 돌려준다. */
export const getGoForms = (): ReadonlyArray<GoForm> => GO_FORMS

/**
 * 도감번호의 모든 폼을 돌려준다.
 *
 * @returns 기본 폼이 첫 번째다. 없는 번호면 빈 배열
 */
export const getGoFormsByNumber = (number: number): ReadonlyArray<GoForm> =>
  FORMS_BY_NUMBER.get(number) ?? []

/**
 * 기술 하나를 찾는다. 없는 ID면 예외를 던진다.
 *
 * @param id - GoMoveSet에 담긴 기술 ID
 */
export const getGoMove = (id: string): GoMove => {
  const move = MOVES_BY_ID.get(id)
  if (!move) {
    throw new Error(`GO 기술 데이터에 없는 ID: ${id}`)
  }
  return move
}

/** 데이터 기준일을 돌려준다. */
export const getGoDataMeta = (): GoDataMeta => metaJson
