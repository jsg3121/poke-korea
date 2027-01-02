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
    </aside>
  )
}

export default GoDataNotice
