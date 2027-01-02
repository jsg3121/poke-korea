import { Fragment } from 'react'

import { getGoWebPageJsonLd } from '~/constants/goJsonLd'
import { GoFormItem } from '~/containers/go/pokemon/utils/goFormItems.util'
import { GO_PATH } from '~/containers/go/shared/goPath.module'
import GoPokemon from '~/views/go/GoPokemon.view'

import { getGoPokemonSeoText } from '../_metadata/goPokemonMetadata'

interface GoPokemonPageShellProps {
  items: ReadonlyArray<GoFormItem>
  activeItem: GoFormItem
  sourceUpdatedAt: string
}

const GoPokemonPageShell = ({
  items,
  activeItem,
  sourceUpdatedAt,
}: GoPokemonPageShellProps) => {
  const [firstItem] = items
  const trailItems =
    activeItem.slug === firstItem.slug ? [firstItem] : [firstItem, activeItem]
  const { title, description } = getGoPokemonSeoText(items, activeItem)
  const webPageJsonLd = getGoWebPageJsonLd({
    name: title,
    description,
    path: activeItem.path,
    trail: [
      { name: '포켓몬 GO', path: GO_PATH },
      ...trailItems.map(({ name, path }) => ({ name, path })),
    ],
  })

  return (
    <Fragment>
      <GoPokemon
        items={items}
        activeItem={activeItem}
        sourceUpdatedAt={sourceUpdatedAt}
      />
      <script
        id="go-pokemon-webpage-jsonLd"
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(webPageJsonLd) }}
      />
    </Fragment>
  )
}

export default GoPokemonPageShell
