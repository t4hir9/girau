import Link from "next/link";

export default function NotFound() {
  return (
    <div className="flex flex-col items-center justify-center min-h-[70vh] text-center px-4">
      <h1 className="text-8xl font-serif font-bold text-primary mb-4">404</h1>
      <p className="text-xl text-muted-foreground mb-2">Page not found</p>
      <p className="text-muted-foreground mb-8">
        The page you are looking for does not exist.
      </p>
      <Link
        href="/"
        className="bg-accent text-white px-8 py-3 font-bold uppercase tracking-widest text-sm hover:bg-accent/90 transition-colors"
      >
        Return Home
      </Link>
    </div>
  );
}
