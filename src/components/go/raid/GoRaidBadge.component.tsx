interface GoRaidBadgeProps {
  label: string
}

const GoRaidBadge = ({ label }: GoRaidBadgeProps) => {
  return (
    <span className="inline-block shrink-0 whitespace-nowrap rounded-md border border-solid border-primary-2 px-1.5 text-2xs font-semibold text-primary-1 desktop:text-xs">
      {label}
    </span>
  )
}

export default GoRaidBadge
