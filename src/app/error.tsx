"use client";

export default function Error({
  reset,
}: {
  error: Error & { digest?: string };
  reset: () => void;
}) {
  return (
    <main className="flex min-h-screen flex-col items-center justify-center gap-4 p-8 text-center">
      <h1 className="text-2xl font-bold">Couldn&apos;t load the weather</h1>
      <p className="max-w-md text-slate-600">
        The weather service didn&apos;t respond. This is usually temporary —
        please try again in a moment.
      </p>
      <button
        type="button"
        onClick={reset}
        className="rounded-lg bg-slate-900 px-4 py-2 font-medium text-white hover:bg-slate-700"
      >
        Try again
      </button>
    </main>
  );
}
