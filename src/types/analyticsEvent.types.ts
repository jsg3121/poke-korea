export type FormTypeParam =
  | 'default'
  | 'mega'
  | 'form'
  | 'region'
  | 'gigantamax'

export interface AnalyticsEventMap {
  use_name_search: {
    section: 'type_calc'
    query: string
    pokemon_number: number
    form_type: Exclude<FormTypeParam, 'gigantamax'>
    is_first_search: 'true' | 'false'
  }
  use_type_calc: {
    input_method: 'chip' | 'name'
    types: string
  }
  stats_tab_status: {
    tab: 'base' | 'real'
    form_type: FormTypeParam
    pokemon_number: number
  }
  go_section_view: {
    section: GoSectionSource
    types: string
  }
  go_section_link_click: {
    section: GoSectionSource | 'go_result'
    link_target: GoLinkTarget
    destination: string
  }
  go_calc_run: {
    types: string
    trigger: 'select' | 'mode_switch'
  }
  quiz_complete: {
    quiz_type: QuizTypeParam
    score: number
    total: number
  }
}

export type QuizTypeParam =
  | 'pokemon_type'
  | 'ability'
  | 'silhouette'
  | 'type_effectiveness'

export type GoSectionSource = 'detail_section' | 'main_section'

export type GoLinkTarget =
  | 'type_detail'
  | 'pokemon_detail'
  | 'list'
  | 'calculator'
