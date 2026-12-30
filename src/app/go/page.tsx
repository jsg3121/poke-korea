import { Fragment } from 'react'

import { getGoWebPageJsonLd } from '~/constants/goJsonLd'
import {
  getGoDataMeta,
  getGoForms,
  getGoFormsByNumber,
} from '~/containers/go/shared/goData.module'
import { GO_PATH } from '~/containers/go/shared/goPath.module'
import GoHub from '~/views/go/GoHub.view'

import {
  GO_HUB_DESCRIPTION,
  GO_HUB_META,
  GO_HUB_TITLE,
} from './_metadata/goHubMetadata'

export const metadata = GO_HUB_META

const GoHubPage = () => {
  const pokemonList = getGoForms()
    .filter(({ kind }) => kind === 'base')
    .map(({ id, number, name, imageCode }) => {
      const otherFormNames = getGoFormsByNumber(number)
        .filter((form) => form.id !== id)
        .map((form) => form.name)

      return {
        number,
        name,
        imageCode,
        ...(otherFormNames.length > 0 && { otherFormNames }),
      }
    })
  const { sourceUpdatedAt } = getGoDataMeta()
  const webPageJsonLd = getGoWebPageJsonLd({
    name: GO_HUB_TITLE,
    description: GO_HUB_DESCRIPTION,
    path: GO_PATH,
    trail: [{ name: '포켓몬 GO', path: GO_PATH }],
  })

  return (
    <Fragment>
      <GoHub pokemonList={pokemonList} sourceUpdatedAt={sourceUpdatedAt} />
      <script
        id="go-hub-webpage-jsonLd"
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(webPageJsonLd) }}
      />
    </Fragment>
  )
}

export default GoHubPage
