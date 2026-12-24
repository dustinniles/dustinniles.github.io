import Link from 'next/link';

export default function NotFound() {
  return (
    <main id="main" className="mx-auto max-w-6xl px-6 py-32 md:px-12">
      <h1 className="text-4xl font-light tracking-tight">There’s no page here</h1>
      <p className="mt-6">
        <Link href="/" className="underline underline-offset-4">
          Go to the homepage
        </Link>
      </p>
    </main>
  );
}
