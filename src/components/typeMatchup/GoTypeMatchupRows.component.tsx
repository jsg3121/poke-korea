import {
  GO_MULTIPLIER_LABEL,
  GoEffectivenessGroup,
  GoEffectivenessStep,
} from '~/modules/goTypeEffectiveness.module'
import { buildTypeDetailPath, getTypeLabel } from '~/modules/typeParams.module'
import IntentLink from '~/components/link/IntentLink.component'
import Tag from '~/components/tag/Tag.component'

const BORDER_BY_STEP: Record<GoEffectivenessStep, string> = {
  2: 'border-grade-danger',
  1: 'border-grade-warning',
  0: 'border-primary-3',
  [-1]: 'border-grade-good',
  [-2]: 'border-grade-better',
  [-3]: 'border-grade-best',
}

const MAIN_SERIES_LABEL_BY_STEP: Record<GoEffectivenessStep, string> = {
  2: '4배',
  1: '2배',
  0: '1배',
  [-1]: '0.5배',
  [-2]: '0.25배',
  [-3]: '0.125배',
}

const getMainSeriesLabel = ({ step, entries }: GoEffectivenessGroup) =>
  Array.from(
    new Set(
      entries.map((entry) =>
        entry.isMainSeriesImmune ? '0배' : MAIN_SERIES_LABEL_BY_STEP[step],
      ),
    ),
  ).join('·')

interface GoTypeMatchupRowsProps {
  title: string
  groups: Array<GoEffectivenessGroup>
}

const GoTypeMatchupRows = ({ title, groups }: GoTypeMatchupRowsProps) => {
  if (groups.length === 0) return null

  return (
    <div>
      <h3 className="mb-2 text-sm font-bold text-primary-1 desktop:text-base">
        {title}
      </h3>
      <dl className="flex flex-col gap-3">
        {groups.map((group) => (
          <div
            key={group.step}
            className={`border-l-4 border-solid pl-3 ${BORDER_BY_STEP[group.step]}`}
          >
            <dt className="text-sm font-bold text-primary-1 desktop:text-base">
              {GO_MULTIPLIER_LABEL[group.step]}
              {group.step <= -2 && (
                <span className="sr-only">
                  {` (정확히 ${group.multiplier}배)`}
                </span>
              )}{' '}
              <span className="text-2xs font-normal text-primary-2 desktop:text-xs">
                (본편 {getMainSeriesLabel(group)})
              </span>
            </dt>
            <dd className="m-0 mt-1.5 flex flex-wrap gap-1.5">
              {group.entries.map(({ type, isMainSeriesImmune }) => (
                <IntentLink
                  key={type}
                  href={buildTypeDetailPath(type)}
                  aria-label={`${getTypeLabel(type)} 타입 약점과 상성 보기${isMainSeriesImmune ? ', 본편에서는 효과 없음' : ''}`}
                  className="flex items-center gap-1 rounded-lg focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-primary-1"
                >
                  <Tag type={type} />
                  {isMainSeriesImmune && (
                    <span className="text-2xs font-semibold text-primary-1 desktop:text-xs">
                      본편 무효
                    </span>
                  )}
                </IntentLink>
              ))}
            </dd>
          </div>
        ))}
      </dl>
    </div>
  )
}

export default GoTypeMatchupRows
