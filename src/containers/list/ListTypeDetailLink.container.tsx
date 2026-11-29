import { PokemonFilterInput } from '~/graphql/typeGenerated'
import IntentLink from '~/components/link/IntentLink.component'

import { getTypeDetailLink } from './modules/listHeading.module'

interface ListTypeDetailLinkProps {
  filter: PokemonFilterInput
}

const ListTypeDetailLink = ({ filter }: ListTypeDetailLinkProps) => {
  const typeDetail = getTypeDetailLink(filter)

  if (!typeDetail) return null

  return (
    <IntentLink
      href={typeDetail.path}
      className="inline-block h-7 whitespace-nowrap px-2 text-aligned-md text-xs font-medium text-primary-4 hover:underline focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-1 focus-visible:outline-primary-4 desktop:text-sm"
    >
      {typeDetail.label} 약점·상성 보기 <span aria-hidden="true">→</span>
    </IntentLink>
  )
}

export default ListTypeDetailLink
