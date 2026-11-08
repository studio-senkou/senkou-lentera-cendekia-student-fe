export function ErrorMessages({
  errors,
}: {
  errors: Array<string | { message: string }>
}) {
  return (
    <>
      {errors.map((error) => (
        <div
          key={typeof error === 'string' ? error : error.message}
          className="text-clay-dark mt-1 text-sm font-medium"
        >
          {typeof error === 'string' ? error : error.message}
        </div>
      ))}
    </>
  )
}
