import Link from 'next/link';

export default function NotFound() {
  return (
    <div className="min-h-screen bg-[#111418] text-white flex flex-col items-center justify-center px-6 text-center gap-4">
      <p className="font-mono text-xs tracking-[0.14em] uppercase text-[#E82127]">
        404 · Page Not Found
      </p>
      <h1 className="font-display font-bold text-3xl md:text-4xl text-white">
        Return to the Tesla India Catalogue
      </h1>
      <p className="text-sm text-[#A9ABB1] max-w-md">
        The page you are looking for does not exist or has been moved.
      </p>
      <Link
        href="/"
        className="btn-shine mt-2 inline-flex items-center justify-center px-6 py-2.5 rounded bg-[#C00015] hover:bg-[#E82127] text-white text-sm font-medium"
      >
        Back to Lineup
      </Link>
    </div>
  );
}
