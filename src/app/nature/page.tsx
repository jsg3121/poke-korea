import { Fragment } from 'react'

import { NATURE_WEBPAGE_JSON_LD } from '~/constants/natureJsonLd'
import Nature from '~/views/nature/Nature.view'

import { NATURE_META } from './_metadata/natureMetadata'

export const metadata = NATURE_META

const NaturePage = () => {
  return (
    <Fragment>
      <Nature />
      <script
        id="nature-webpage-jsonLd"
        type="application/ld+json"
        dangerouslySetInnerHTML={{
          __html: JSON.stringify(NATURE_WEBPAGE_JSON_LD),
        }}
      />
    </Fragment>
  )
}

export default NaturePage
