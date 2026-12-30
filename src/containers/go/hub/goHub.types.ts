import { GoForm } from '../shared/goPokemon.types'

export interface GoHubPokemon
  extends Pick<GoForm, 'number' | 'name' | 'imageCode'> {
  /** 검색에만 쓰는 다른 폼 이름. 다른 폼이 없으면 필드도 없다 */
  otherFormNames?: ReadonlyArray<string>
}
