import { ReactNode } from 'react'

interface GoInfoCardProps {
  titleId: string
  title: string
  children: ReactNode
}

const GoInfoCard = ({ titleId, title, children }: GoInfoCardProps) => {
  return (
    <section aria-labelledby={titleId} className="card-detail h-auto min-w-0">
      <h2
        id={titleId}
        className="mb-4 min-h-8 w-full break-keep border-b border-solid border-primary-1 text-left text-lg font-bold leading-8 text-primary-1 desktop:mb-6 desktop:min-h-11 desktop:text-[1.75rem] desktop:leading-[2.75rem]"
      >
        {title}
      </h2>
      {children}
    </section>
  )
}

export default GoInfoCard
