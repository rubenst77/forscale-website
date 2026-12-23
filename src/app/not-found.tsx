import Link from "next/link";

export default function NotFound() {
  return (
    <div className="container mx-auto flex min-h-[60vh] flex-col items-start justify-center gap-6 px-5 py-24 lg:px-10">
      <p className="text-sm uppercase tracking-widest text-text-secondary">404</p>
      <h1 className="text-4xl font-semibold text-text-primary lg:text-5xl">
        Page not found
      </h1>
      <Link href="/" className="text-text-primary underline underline-offset-4">
        Back to home
      </Link>
    </div>
  );
}