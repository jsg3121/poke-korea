import { getButtonClass } from '~/components/button/button.util'
import IntentLink from '~/components/link/IntentLink.component'

interface GoHubPaginationProps {
  previousHref?: string
  nextHref?: string
}

const GoHubPagination = ({ previousHref, nextHref }: GoHubPaginationProps) => {
  if (previousHref === undefined && nextHref === undefined) return null

  return (
    <nav aria-label="페이지 이동" className="flex justify-center gap-3 pt-8">
      {previousHref !== undefined && (
        <IntentLink
          href={previousHref}
          className={getButtonClass({ variant: 'secondary' })}
        >
          이전 페이지
        </IntentLink>
      )}
      {nextHref !== undefined && (
        <IntentLink
          href={nextHref}
          className={getButtonClass({ variant: 'secondary' })}
        >
          다음 페이지
        </IntentLink>
      )}
    </nav>
  )
}

export default GoHubPagination
