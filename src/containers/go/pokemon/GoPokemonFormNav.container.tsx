'use client'

import { MouseEvent } from 'react'

import { getFormLinkClass } from '~/containers/detail/utils/detailFormLink.util'

interface GoPokemonFormNavProps {
  items: ReadonlyArray<{ hash: string; label: string }>
  activeIndex: number
  onClickForm: (hash: string) => void
}

const GoPokemonFormNav = ({
  items,
  activeIndex,
  onClickForm,
}: GoPokemonFormNavProps) => {
  const handleClickLink = (event: MouseEvent<HTMLAnchorElement>) => {
    const { metaKey, ctrlKey, shiftKey, altKey, currentTarget } = event
    const { formHash } = currentTarget.dataset
    if (metaKey || ctrlKey || shiftKey || altKey || formHash === undefined) {
      return
    }

    event.preventDefault()
    onClickForm(formHash)
  }

  return (
    <nav
      aria-label="포켓몬 모습 전환"
      className="w-full px-4 desktop:mx-auto desktop:max-w-7xl"
    >
      <ul className="flex flex-wrap items-center gap-3">
        {items.map(({ hash, label }, index) => (
          <li key={hash}>
            <a
              href={`#${hash}`}
              data-form-hash={hash}
              onClick={handleClickLink}
              className={getFormLinkClass(index === activeIndex)}
              aria-current={index === activeIndex ? 'true' : undefined}
            >
              {label}
            </a>
          </li>
        ))}
      </ul>
    </nav>
  )
}

export default GoPokemonFormNav
