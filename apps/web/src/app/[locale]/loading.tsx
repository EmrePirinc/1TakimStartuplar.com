export default function Loading() {
  return (
    <div className="flex min-h-[60vh] items-center justify-center">
      <div className="flex flex-col items-center gap-4">
        <div className="h-8 w-8 animate-spin rounded-full border-4 border-muted border-t-primary" />
        <div className="space-y-3">
          <div className="h-4 w-48 animate-pulse rounded-md bg-muted" />
          <div className="h-4 w-36 animate-pulse rounded-md bg-muted" />
        </div>
      </div>
    </div>
  );
}
