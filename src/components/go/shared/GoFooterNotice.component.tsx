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
    <>
      <p className={className}>
        Pokémon GO content and materials are trademarks and copyrights of
        Niantic, Scopely, The Pokémon Company, Nintendo or their licensors. All
        rights reserved.
      </p>
      <p className={className}>
        포케 코리아는 비공식 팬 사이트이며, 포켓몬 GO의 권리는 원저작자에게
        있어요.
      </p>
    </>
  )
}

export default GoFooterNotice
