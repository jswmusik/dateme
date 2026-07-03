export default function Home() {
  return (
    <main className="flex flex-1 flex-col items-center justify-center gap-6 px-6 py-24 text-center">
      <p className="text-sm font-medium uppercase tracking-widest text-zinc-500">
        Walking skeleton — Milestone 0
      </p>
      <h1 className="max-w-2xl text-4xl font-semibold tracking-tight sm:text-5xl">
        Dating Platform
        <span className="block text-lg font-normal text-zinc-500">
          (working title — no brand yet)
        </span>
      </h1>
      <p className="max-w-xl text-lg leading-8 text-zinc-600 dark:text-zinc-400">
        A Scandinavian ↔ Eastern-European dating platform with built-in live
        chat translation, so a shared language is never required.
      </p>
      <p className="max-w-xl text-sm text-zinc-500">
        No product features yet. This page only proves the deployment pipeline
        works end to end.
      </p>
    </main>
  );
}
