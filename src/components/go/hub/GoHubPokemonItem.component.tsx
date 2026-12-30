import { memo } from 'react'

import { getImageSrc } from '~/modules/image.module'
import { pokemonNumberFormat } from '~/modules/pokemonCard.module'
import Image from '~/components/Image.component'
import IntentLink from '~/components/link/IntentLink.component'

interface GoHubPokemonItemProps {
  href: string
  number: number
  name: string
  imageCode: string
}

const GoHubPokemonItem = ({
  href,
  number,
  name,
  imageCode,
}: GoHubPokemonItemProps) => {
  return (
    <li className="[contain-intrinsic-size:auto_3.75rem] [content-visibility:auto]">
      <IntentLink
        href={href}
        className="flex h-full min-h-touch w-full min-w-0 items-center gap-2 rounded-2xl border border-solid border-primary-2 px-3 py-2 transition-colors hover:border-primary-4 hover:bg-primary-2 focus-visible:outline focus-visible:outline-2 focus-visible:-outline-offset-2 focus-visible:outline-primary-4"
      >
        <span className="block h-10 w-10 shrink-0">
          <Image
            alt=""
            src={getImageSrc({ imageCode, isShiny: false })}
            width="100%"
            height="100%"
            imageSize={{ width: 40, height: 40 }}
            loading="lazy"
          />
        </span>
        <span className="flex min-w-0 flex-col">
          <span className="text-xs text-primary-3">
            No.{pokemonNumberFormat(number)}
          </span>
          <span className="break-keep text-base font-semibold text-primary-4">
            {name}
          </span>
        </span>
      </IntentLink>
    </li>
  )
}

export default memo(GoHubPokemonItem)
