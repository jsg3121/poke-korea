type GoFormBadgeKind = 'mega' | 'shadow'

interface GoFormBadgeProps {
  kind: GoFormBadgeKind
}

const FORM_BADGE: Record<
  GoFormBadgeKind,
  { label: string; className: string }
> = {
  mega: { label: '메가', className: 'bg-amber-500 text-white' },
  shadow: { label: '그림자', className: 'bg-purple-800 text-white' },
}

const GoFormBadge = ({ kind }: GoFormBadgeProps) => {
  const { label, className } = FORM_BADGE[kind]

  return (
    <span
      className={`inline-block shrink-0 whitespace-nowrap rounded px-1 py-0.5 text-[10px] font-bold leading-none ${className}`}
    >
      {label}
    </span>
  )
}

export default GoFormBadge
