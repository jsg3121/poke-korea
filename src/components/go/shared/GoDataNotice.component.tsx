const SOURCE_LINK_CLASS =
  'text-primary-3 underline underline-offset-2 focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-primary-4'

interface GoDataNoticeProps {
  /** YYYY-MM-DD */
  sourceUpdatedAt: string
}

const GoDataNotice = ({ sourceUpdatedAt }: GoDataNoticeProps) => {
  return (
    <aside
      aria-label="포켓몬 GO 데이터 안내"
      className="w-full pt-10 text-center text-sm leading-relaxed text-primary-3"
    >
      <p>
        데이터 기준일 <time dateTime={sourceUpdatedAt}>{sourceUpdatedAt}</time>
      </p>
      <p>
        출처{' '}
        <a
          href="https://pvpoke.com"
          target="_blank"
          rel="noopener noreferrer"
          className={SOURCE_LINK_CLASS}
        >
          PvPoke
        </a>
        {', '}
        <a
          href="https://github.com/alexelgt/game_masters"
          target="_blank"
          rel="noopener noreferrer"
          className={SOURCE_LINK_CLASS}
        >
          alexelgt/game_masters
        </a>
      </p>
      <p className="mt-2">
        포케 코리아는 비공식 팬 사이트이며, 포켓몬 GO의 권리는 원저작자에게
        있어요.
      </p>
      <p>
        Pokémon GO content and materials are trademarks and copyrights of
        Niantic, Scopely, The Pokémon Company, Nintendo or their licensors. All
        rights reserved.
      </p>
    </aside>
  )
}

export default GoDataNotice
