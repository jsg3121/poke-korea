'use client'

import { useTypeEffectiveness } from '~/context/TypeEffectiveness.context'
import GoSectionTracker from '~/components/common/GoSectionTracker.component'

import GoTypeCalculatorResult from './GoTypeCalculatorResult.container'
import GoTypeEffectivenessTable from './GoTypeEffectivenessTable.container'
import { toTypesParam } from './shared/typeCalcEvent.util'
import TypeEffectivenessGoGuide from './TypeEffectivenessGoGuide.container'

const GoTypeEffectivenessPanel = () => {
  const { selectTypeList } = useTypeEffectiveness()
  const types = toTypesParam(selectTypeList) || 'none'

  return (
    <GoSectionTracker source="main_section" types={types}>
      <GoTypeCalculatorResult />
      <GoTypeEffectivenessTable />
      <TypeEffectivenessGoGuide />
    </GoSectionTracker>
  )
}

export default GoTypeEffectivenessPanel
