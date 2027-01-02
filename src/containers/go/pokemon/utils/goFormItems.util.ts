import {
  GoMoveSetFragment,
  GoPokemonFormFragment,
  GoRaidRankFragment,
} from '~/graphql/typeGenerated'
import {
  buildGoFormSlug,
  buildGoPokemonPath,
} from '~/containers/go/shared/goPath.module'

export interface GoFormItem {
  slug: string
  path: string
  /** 그림자는 같은 폼의 일반 모습 경로다 */
  canonicalPath: string
  name: string
  isShadow: boolean
  form: GoPokemonFormFragment
  moves: GoMoveSetFragment
  raidRanks: ReadonlyArray<GoRaidRankFragment>
}

/**
 * 폼 목록을 전환 항목으로 펼친다. 그림자가 있는 폼은 바로 뒤에 그림자 항목이 붙는다.
 *
 * @param forms - 기본 폼이 첫 번째인 목록. 순서를 그대로 유지한다
 * @returns 첫 항목의 경로에는 slug가 없다
 */
export const getGoFormItems = (
  forms: ReadonlyArray<GoPokemonFormFragment>,
): Array<GoFormItem> =>
  forms.flatMap((form, index) => {
    const slug = buildGoFormSlug(form.id, false)
    const path = buildGoPokemonPath(form.number, index > 0 ? slug : undefined)
    const normalItem: GoFormItem = {
      slug,
      path,
      canonicalPath: path,
      name: form.name,
      isShadow: false,
      form,
      moves: form.moves,
      raidRanks: form.raidRanks,
    }
    if (!form.shadow) return [normalItem]

    const shadowSlug = buildGoFormSlug(form.id, true)
    const shadowItem: GoFormItem = {
      slug: shadowSlug,
      path: buildGoPokemonPath(form.number, shadowSlug),
      canonicalPath: path,
      name: `그림자 ${form.name}`,
      isShadow: true,
      form,
      moves: form.shadow,
      raidRanks: form.shadowRaidRanks,
    }
    return [normalItem, shadowItem]
  })
