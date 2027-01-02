import IntentLink from '~/components/link/IntentLink.component'
import { getFormLinkClass } from '~/containers/detail/utils/detailFormLink.util'

import { GoFormItem } from './utils/goFormItems.util'

interface GoPokemonFormNavProps {
  items: ReadonlyArray<GoFormItem>
  activeSlug: string
}

const GoPokemonFormNav = ({ items, activeSlug }: GoPokemonFormNavProps) => {
  return (
    <nav
      aria-label="포켓몬 모습 전환"
      className="w-full px-4 desktop:mx-auto desktop:max-w-7xl"
    >
      <ul className="flex flex-wrap items-center gap-3">
        {items.map(({ slug, path, name }) => (
          <li key={slug}>
            <IntentLink
              href={path}
              replace
              scroll={false}
              className={getFormLinkClass(slug === activeSlug)}
              aria-current={slug === activeSlug ? 'page' : undefined}
            >
              {name}
            </IntentLink>
          </li>
        ))}
      </ul>
    </nav>
  )
}

export default GoPokemonFormNav
