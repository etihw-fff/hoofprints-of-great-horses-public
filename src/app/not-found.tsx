import Link from "next/link";

export default function NotFound() {
  return (
    <main className="flex min-h-svh flex-col items-center justify-center bg-black px-6 text-center text-white">
      <p className="mb-4 text-xs tracking-[0.2em] uppercase">404</p>

      <h1 className="text-3xl font-medium md:text-5xl">Page not found</h1>

      <p className="mt-4 max-w-md text-sm leading-relaxed text-white/60">
        The page you are looking for does not exist.
      </p>

      <Link
        href="/"
        className="mt-8 border border-white px-5 py-2 text-sm transition-opacity hover:opacity-60 focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-white"
      >
        Back to home
      </Link>
    </main>
  );
}
