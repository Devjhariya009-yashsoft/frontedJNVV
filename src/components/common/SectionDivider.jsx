export default function SectionDivider() {
  return (
    <div className="mx-auto flex w-full max-w-4xl items-center gap-6 py-2">
      <div className="h-px flex-1 bg-gradient-to-r from-transparent via-primary/20 to-transparent" />
      <div className="flex items-center gap-1">
        <span className="h-2 w-2 rounded-full bg-primary/40" />
        <span className="h-2 w-2 rounded-full bg-secondary/40" />
        <span className="h-2 w-2 rounded-full bg-accent/40" />
      </div>
      <div className="h-px flex-1 bg-gradient-to-r from-transparent via-primary/20 to-transparent" />
    </div>
  )
}
