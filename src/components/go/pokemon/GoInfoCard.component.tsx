import { ReactNode } from 'react'

interface GoInfoCardProps {
  titleId: string
  title: string
  /** 제목 바로 옆에 두는 버튼. 제목 이름에 섞이지 않게 h2 밖에 그린다 */
  titleAction?: ReactNode
  children: ReactNode
}

const GoInfoCard = ({
  titleId,
  title,
  titleAction,
  children,
}: GoInfoCardProps) => {
  return (
    <section aria-labelledby={titleId} className="card-detail h-auto min-w-0">
      <div className="relative mb-4 flex w-full items-center border-b border-solid border-primary-1 desktop:mb-6">
        <h2
          id={titleId}
          className="min-h-8 min-w-0 break-words break-keep text-left text-lg font-bold leading-8 text-primary-1 desktop:min-h-11 desktop:text-[1.75rem] desktop:leading-[2.75rem]"
        >
          {title}
        </h2>
        {titleAction}
      </div>
      {children}
    </section>
  )
}

export default GoInfoCard
