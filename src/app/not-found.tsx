import Link from "next/link";

export default function NotFound() {
  return (
    <main className="mx-auto flex min-h-screen max-w-screen-sm flex-col justify-center px-6">
      <p className="text-sm font-semibold uppercase tracking-widest text-muted">404</p>
      <h1 className="mt-3 font-heading text-4xl font-semibold tracking-tight text-foreground">Page not found</h1>
      <p className="mt-4">The page you were looking for does not exist.</p>
      <Link href="/" className="mt-8 font-semibold text-foreground hover:text-accent">
        ← Back to home
      </Link>
    </main>
  );
}
