export default function LoadingState() {
  return (
    <main className="flex min-h-screen flex-col items-center gap-6 p-8" aria-busy="true">
      <div className="flex flex-col items-center gap-3">
        <div className="h-8 w-40 animate-pulse rounded bg-slate-200" />
        <div className="h-16 w-32 animate-pulse rounded bg-slate-200" />
        <div className="h-5 w-24 animate-pulse rounded bg-slate-200" />
      </div>
      <div className="grid w-full max-w-3xl grid-cols-2 gap-3 sm:grid-cols-4">
        {Array.from({ length: 4 }, (_, i) => (
          <div key={i} className="h-16 animate-pulse rounded-xl bg-slate-200" />
        ))}
      </div>
      <p className="text-sm text-slate-500" role="status">
        Loading weather…
      </p>
    </main>
  );
}