export default function Footer() {
  return (
    <footer role="contentinfo" className="border-t border-surface-lighter/50 bg-surface/90 backdrop-blur-sm">
      <div className="mx-auto max-w-7xl px-4 py-6 sm:px-6 lg:px-8">
        <div className="flex flex-col items-center gap-2 text-center">
          <p className="text-sm text-text-muted">
            <span className="text-primary font-semibold">TokiSona</span> — lipu nimi pi toki pona
          </p>
          <p className="text-xs text-text-muted/60">
            © {new Date().getFullYear()} • Data from{' '}
            <a
              href="https://linku.la"
              target="_blank"
              rel="noopener noreferrer"
              className="text-primary/70 hover:text-primary underline-offset-2 hover:underline"
              aria-label="Visit Linku.la (opens in new tab)"
            >
              Linku
            </a>
          </p>
        </div>
      </div>
    </footer>
  );
}
