import { Link } from 'react-router-dom';

export default function HomePage() {
  return (
    <section className="relative flex min-h-[calc(100vh-140px)] flex-col items-center justify-center px-4 py-20 overflow-hidden">
      {/* Background decorative elements */}
      <div className="absolute inset-0 overflow-hidden pointer-events-none" aria-hidden="true">
        <div className="absolute -top-40 -right-40 h-96 w-96 rounded-full bg-primary/5 blur-3xl" />
        <div className="absolute -bottom-40 -left-40 h-96 w-96 rounded-full bg-secondary/5 blur-3xl" />
        <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 h-[600px] w-[600px] rounded-full bg-accent/3 blur-3xl" />
      </div>

      <div className="relative z-10 flex flex-col items-center text-center max-w-3xl">
        {/* SVG inline: sitelen pona decorativo */}
        <div className="mb-8 flex items-center justify-center" aria-hidden="true">
          <svg
            xmlns="http://www.w3.org/2000/svg"
            viewBox="0 0 120 120"
            width="120"
            height="120"
            className="opacity-80"
          >
            {/* Outer circle */}
            <circle cx="60" cy="60" r="55" fill="none" stroke="currentColor" strokeWidth="2" className="text-primary/30" />
            {/* Inner glyphs representing toki pona sitelen */}
            <circle cx="60" cy="38" r="14" fill="currentColor" className="text-primary/60" />
            <path d="M60 56 L40 88 L80 88 Z" fill="currentColor" className="text-primary/40" />
            {/* Small dots representing other glyphs */}
            <circle cx="35" cy="55" r="6" fill="currentColor" className="text-secondary/50" />
            <circle cx="85" cy="55" r="6" fill="currentColor" className="text-secondary/50" />
            <circle cx="42" cy="76" r="4" fill="currentColor" className="text-accent/40" />
            <circle cx="78" cy="76" r="4" fill="currentColor" className="text-accent/40" />
          </svg>
        </div>

        {/* Badge */}
        <span className="mb-6 inline-flex items-center gap-2 rounded-full border border-primary/20 bg-primary/5 px-4 py-1.5 text-xs font-medium text-primary">
          <span className="h-1.5 w-1.5 rounded-full bg-primary animate-pulse" />
          lipu nimi pi toki pona
        </span>

        {/* Main heading */}
        <h1 className="text-4xl sm:text-5xl md:text-6xl font-bold leading-tight tracking-tight text-center">
          <span className="text-text-primary">Discover the language</span>
          <br />
          <span className="text-text-primary">of good: </span>
          <span className="bg-gradient-to-r from-primary via-primary-light to-accent bg-clip-text text-transparent">
            toki pona
          </span>
        </h1>

        {/* Subtitle */}
        <p className="mt-6 max-w-xl text-lg text-text-secondary leading-relaxed text-center">
          Explore the complete dictionary of toki pona, the minimalist language created by
          Sonja Lang. Only ~137 words to express an entire world of ideas.
        </p>

        {/* CTA */}
        <div className="mt-10 flex flex-col sm:flex-row gap-4">
          <Link
            to="/explorar"
            className="group inline-flex items-center justify-center gap-2 rounded-2xl bg-primary px-8 py-4 text-base font-semibold text-surface shadow-lg shadow-primary/25 transition-all duration-300 hover:bg-primary-dark hover:shadow-xl hover:shadow-primary/30 hover:scale-105 active:scale-95"
          >
            Explore Dictionary
            <svg
              xmlns="http://www.w3.org/2000/svg"
              viewBox="0 0 20 20"
              fill="currentColor"
              width="18"
              height="18"
              className="transition-transform duration-200 group-hover:translate-x-1"
              aria-hidden="true"
            >
              <path fillRule="evenodd" d="M3 10a.75.75 0 0 1 .75-.75h10.638L10.23 5.29a.75.75 0 1 1 1.04-1.08l5.5 5.25a.75.75 0 0 1 0 1.08l-5.5 5.25a.75.75 0 1 1-1.04-1.08l4.158-3.96H3.75A.75.75 0 0 1 3 10Z" clipRule="evenodd" />
            </svg>
          </Link>
        </div>

        {/* Stats */}
        <div className="mt-16 grid grid-cols-3 gap-8 sm:gap-16">
          <div className="text-center">
            <p className="text-2xl sm:text-3xl font-bold text-primary">~137</p>
            <p className="mt-1 text-xs text-text-muted">Official Words</p>
          </div>
          <div className="text-center">
            <p className="text-2xl sm:text-3xl font-bold text-secondary">14</p>
            <p className="mt-1 text-xs text-text-muted">Phonemes</p>
          </div>
          <div className="text-center">
            <p className="text-2xl sm:text-3xl font-bold text-accent">2001</p>
            <p className="mt-1 text-xs text-text-muted">Creation Year</p>
          </div>
        </div>
      </div>
    </section>
  );
}
