import { Tutor } from "./tutor";

export default function Home() {
  return (
    <main className="mx-auto max-w-xl px-5 py-10">
      <h1 className="text-3xl font-semibold">Shloka Tutor</h1>
      <p className="mt-2 text-stone-600">Listen, then recite from memory. You’ll see which words you missed.</p>
      <Tutor />
    </main>
  );
}
