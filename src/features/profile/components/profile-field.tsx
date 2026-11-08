export function ProfileField({
  label,
  value,
}: {
  label: string
  value: string
}) {
  return (
    <div className="rounded-2xl bg-[#faf9f5] p-4">
      <p className="text-[10px] font-bold uppercase tracking-wider text-[#592643]">
        {label}
      </p>
      <p className="mt-1 truncate text-sm font-bold text-[#3b142a]">{value}</p>
    </div>
  )
}
