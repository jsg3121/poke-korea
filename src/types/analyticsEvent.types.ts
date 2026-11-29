export type FormTypeParam =
  | 'default'
  | 'mega'
  | 'form'
  | 'region'
  | 'gigantamax'

export interface AnalyticsEventMap {
  use_name_search: {
    source: 'type_calc'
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
    source: GoSectionSource
    types: string
  }
  go_section_link_click: {
    source: GoSectionSource | 'go_result'
    link_target: GoLinkTarget
    destination: string
  }
  go_calc_run: {
    types: string
    trigger: 'select' | 'mode_switch'
  }
}

export type GoSectionSource = 'detail_section' | 'main_section'

export type GoLinkTarget =
  | 'type_detail'
  | 'pokemon_detail'
  | 'list'
  | 'calculator'
