'use client'

import { ReactNode, useEffect, useLayoutEffect, useState } from 'react'

import GoPokemonFormNav from './GoPokemonFormNav.container'

// useLayoutEffect는 SSR에서 경고를 내므로 서버에선 useEffect로 대체한다
const useIsomorphicLayoutEffect =
  typeof window !== 'undefined' ? useLayoutEffect : useEffect

interface GoPokemonFormPanel {
  hash: string
  label: string
  nameId: string
  hero: ReactNode
  content: ReactNode
}

interface GoPokemonFormSwitchProps {
  pageTitle: string
  panels: ReadonlyArray<GoPokemonFormPanel>
}

const readLocationHash = (): string => {
  const hash = window.location.hash.slice(1)
  try {
    return decodeURIComponent(hash)
  } catch {
    return hash
  }
}

const GoPokemonFormSwitch = ({
  pageTitle,
  panels,
}: GoPokemonFormSwitchProps) => {
  const [selectedHash, setSelectedHash] = useState('')

  const selectedIndex = panels.findIndex(({ hash }) => hash === selectedHash)
  const activeIndex = Math.max(selectedIndex, 0)

  const handleClickForm = (hash: string) => {
    window.history.replaceState(null, '', `#${hash}`)
    setSelectedHash(hash)
  }

  useIsomorphicLayoutEffect(() => {
    const syncHash = () => setSelectedHash(readLocationHash())

    syncHash()
    window.addEventListener('hashchange', syncHash)
    return () => window.removeEventListener('hashchange', syncHash)
  }, [])

  return (
    <div className="flex flex-col gap-5 desktop:gap-8">
      {activeIndex > 0 && <h1 className="sr-only">{pageTitle}</h1>}
      {panels.map(({ hash, hero }, index) => (
        <div key={hash} hidden={index !== activeIndex}>
          {hero}
        </div>
      ))}
      {panels.length > 1 && (
        <GoPokemonFormNav
          items={panels}
          activeIndex={activeIndex}
          onClickForm={handleClickForm}
        />
      )}
      {panels.map(({ hash, nameId, content }, index) => (
        <section
          key={hash}
          aria-labelledby={nameId}
          hidden={index !== activeIndex}
        >
          {content}
        </section>
      ))}
    </div>
  )
}

export default GoPokemonFormSwitch
