import { Link } from 'react-router-dom';

export default function NotFoundPage() {
  return (
    <section className="flex min-h-[calc(100vh-140px)] flex-col items-center justify-center px-4 py-20">
      <div className="text-center">
        <h1 className="text-8xl sm:text-9xl font-black text-primary/80 tracking-tighter">
          404
        </h1>
        <h2 className="mt-4 text-2xl font-bold text-text-primary">
          sitelen ni li lon ala
        </h2>
        <p className="mt-2 text-text-secondary">
          Page not found — The page you are looking for does not exist.
        </p>
        <Link
          to="/"
          className="mt-8 inline-flex items-center gap-2 rounded-2xl bg-primary px-8 py-3.5 text-base font-semibold text-surface shadow-lg shadow-primary/25 transition-all duration-300 hover:bg-primary-dark hover:scale-105 active:scale-95"
        >
          o tawa lipu open — Back to Home
        </Link>
      </div>
    </section>
  );
}
