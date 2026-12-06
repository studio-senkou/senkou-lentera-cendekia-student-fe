// ponytail: Luminar profile field uses container low background with subtle border
export function ProfileField({
  label,
  value,
}: {
  label: string
  value: string
}) {
  return (
    <div className="rounded-xl border border-light-outline-variant bg-light-surface-container-low p-4">
      <p className="text-[11px] font-bold uppercase tracking-wider text-light-on-surface-variant">
        {label}
      </p>
      <p className="mt-1 truncate text-sm font-semibold text-foreground">{value}</p>
    </div>
  )
}
