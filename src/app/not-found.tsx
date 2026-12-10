import Link from "next/link";

export default function NotFound() {
  return (
    <main className="container-page flex min-h-screen flex-col items-start justify-center">
      <p className="text-primary text-sm font-semibold tracking-wide uppercase">
        404
      </p>
      <h1 className="mt-3 text-4xl font-bold">Page not found</h1>
      <p className="text-muted-foreground mt-4">
        The requested page does not exist in this preview.
      </p>
      <Link
        className="bg-primary text-primary-foreground mt-6 inline-flex min-h-11 items-center rounded-lg px-5 font-medium hover:opacity-90"
        href="/"
      >
        Return home
      </Link>
    </main>
  );
}
