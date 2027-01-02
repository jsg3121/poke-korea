import { PokemonType } from '~/graphql/typeGenerated'
import { buildTypeSlug, getTypeLabel } from '~/modules/typeParams.module'
import Image from '~/components/Image.component'
import IntentLink from '~/components/link/IntentLink.component'

interface GoRaidTypeLinkProps {
  type: PokemonType
  href: string
}

const GoRaidTypeLink = ({ type, href }: GoRaidTypeLinkProps) => {
  const typeLabel = getTypeLabel(type)

  return (
    <IntentLink
      href={href}
      aria-label={`${typeLabel} 타입 레이드 티어 보기`}
      className="flex min-h-touch w-full min-w-0 items-center justify-between gap-2 whitespace-nowrap rounded-2xl border border-solid border-primary-3 px-3 py-2 text-base font-semibold text-primary-4 transition-colors hover:border-primary-4 hover:bg-primary-2 focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-primary-4"
    >
      <span className="flex items-center gap-2">
        <span className="block h-5 w-5 shrink-0 drop-shadow-[1px_2px_0px_var(--color-black-1)] desktop:h-6 desktop:w-6">
          <Image
            alt=""
            aria-hidden="true"
            src={`/assets/type/${buildTypeSlug(type)}.svg`}
            width="100%"
            height="100%"
            imageSize={{ width: 24, height: 24 }}
            loading="lazy"
          />
        </span>
        {typeLabel}
      </span>
      <span aria-hidden="true" className="text-primary-3">
        ›
      </span>
    </IntentLink>
  )
}

export default GoRaidTypeLink
