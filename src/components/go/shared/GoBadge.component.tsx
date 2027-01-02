interface GoBadgeProps {
  label: string
}

const GoBadge = ({ label }: GoBadgeProps) => {
  return (
    <span className="inline-block shrink-0 whitespace-nowrap rounded-md border border-solid border-primary-2 px-1.5 text-2xs font-semibold text-primary-1 desktop:text-xs">
      {label}
    </span>
  )
}

export default GoBadge
