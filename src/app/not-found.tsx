import { placeholderCopy } from '@/lib/content';

export default function NotFound() {
  return (
    <main id="main" className="grid min-h-svh place-content-center gap-4 text-center">
      <h1 className="display text-6xl">404</h1>
      <p>{placeholderCopy}</p>
      <a href="/" className="underline">Back home</a>
    </main>
  );
}
