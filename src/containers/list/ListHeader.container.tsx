import { PokemonFilterInput } from '~/graphql/typeGenerated'
import PageHeader from '~/components/pageHeader/PageHeader.component'

import { getListHeading } from './modules/listHeading.module'

interface ListHeaderProps {
  filter: PokemonFilterInput
}

const ListHeader = ({ filter }: ListHeaderProps) => {
  const { title, description } = getListHeading(filter)

  return (
    <div className="w-full max-w-[1280px] mx-auto px-4">
      <PageHeader title={title} description={description} />
    </div>
  )
}

export default ListHeader
