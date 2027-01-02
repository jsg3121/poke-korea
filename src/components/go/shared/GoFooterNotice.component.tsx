'use client'

import { usePathname } from 'next/navigation'

import { GO_PATH } from '~/containers/go/shared/goPath.module'

interface GoFooterNoticeProps {
  className: string
}

const GoFooterNotice = ({ className }: GoFooterNoticeProps) => {
  const pathname = usePathname()

  const isGoPath = pathname === GO_PATH || pathname.startsWith(`${GO_PATH}/`)

  if (!isGoPath) return null

  return (
    <p className={className}>
      Pokémon GO content and materials are trademarks and copyrights of Niantic,
      Scopely, The Pokémon Company, Nintendo or their licensors.{' '}
      <span className="inline-block">All rights reserved.</span>
    </p>
  )
}

export default GoFooterNotice
