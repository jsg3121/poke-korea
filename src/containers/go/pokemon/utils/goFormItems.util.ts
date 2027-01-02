import {
  GoMoveSetFragment,
  GoPokemonFormFragment,
  GoRaidRankFragment,
} from '~/graphql/typeGenerated'
import { buildGoFormHash } from '~/containers/go/shared/goPath.module'

export interface GoFormItem {
  hash: string
  label: string
  /** 머리 영역의 제목. 첫 항목은 페이지 제목을 겸한다 */
  title: string
  isFirst: boolean
  isShadow: boolean
  form: GoPokemonFormFragment
  moves: GoMoveSetFragment
  raidRanks: ReadonlyArray<GoRaidRankFragment>
}

/**
 * 폼 목록을 전환 항목으로 펼친다. 그림자가 있는 폼은 바로 뒤에 그림자 항목이 붙는다.
 *
 * @param forms - 기본 폼이 첫 번째인 목록. 순서를 그대로 유지한다
 */
export const getGoFormItems = (
  forms: ReadonlyArray<GoPokemonFormFragment>,
): Array<GoFormItem> =>
  forms.flatMap((form, index) => {
    const isFirst = index === 0
    const normalItem: GoFormItem = {
      hash: buildGoFormHash(form.id, false),
      label: form.name,
      title: isFirst ? `포켓몬고 ${form.name}` : form.name,
      isFirst,
      isShadow: false,
      form,
      moves: form.moves,
      raidRanks: form.raidRanks,
    }
    if (!form.shadow) return [normalItem]

    const shadowItem: GoFormItem = {
      hash: buildGoFormHash(form.id, true),
      label: `그림자 ${form.name}`,
      title: form.name,
      isFirst: false,
      isShadow: true,
      form,
      moves: form.shadow,
      raidRanks: form.shadowRaidRanks,
    }
    return [normalItem, shadowItem]
  })
