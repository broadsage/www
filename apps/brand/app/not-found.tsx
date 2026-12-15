import Link from 'next/link';

export default function NotFound() {
  return (
    <main className="flex-1 flex flex-col items-center justify-center px-6 py-24 text-center">
      <p className="text-sm font-mono uppercase tracking-widest text-brand mb-3">
        404
      </p>
      <h1 className="text-3xl sm:text-4xl font-semibold tracking-tight mb-4">
        Page not found
      </h1>
      <p className="text-base text-muted-foreground max-w-md mb-8">
        The brand resource or page you requested could not be found.
      </p>
      <Link
        href="/"
        className="inline-flex items-center justify-center rounded-lg bg-primary px-5 py-2.5 text-sm font-medium text-primary-foreground hover:bg-primary-hover transition-colors"
      >
        Return to Brand Guidelines
      </Link>
    </main>
  );
}
