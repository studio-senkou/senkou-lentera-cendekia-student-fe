// ponytail: Luminar profile field uses container low background with subtle border
export function ProfileField({
  label,
  value,
}: {
  label: string
  value: string
}) {
  return (
    <div className="rounded-sm border border-neutral-200 bg-neutral-100 p-2">
      <p className="text-sm font-medium tracking-wider text-light-on-surface-variant py-2">
        {label}
      </p>
      <div className="p-2 rounded-xs bg-white">
        <p className="mt-1 truncate text-sm font-medium text-foreground">{value}</p>
      </div>
    </div>
  )
}
