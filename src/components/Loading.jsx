export default function Loading() {
  return (
    <div className="flex flex-col items-center justify-center py-20 gap-4" role="status" aria-live="polite">
      {/* Animated spinner SVG */}
      <svg
        xmlns="http://www.w3.org/2000/svg"
        viewBox="0 0 50 50"
        width="48"
        height="48"
        className="animate-spin text-primary"
        aria-hidden="true"
      >
        <circle
          cx="25"
          cy="25"
          r="20"
          fill="none"
          stroke="currentColor"
          strokeWidth="4"
          strokeDasharray="80, 200"
          strokeLinecap="round"
          opacity="0.3"
        />
        <circle
          cx="25"
          cy="25"
          r="20"
          fill="none"
          stroke="currentColor"
          strokeWidth="4"
          strokeDasharray="40, 200"
          strokeLinecap="round"
        />
      </svg>
      <p className="text-text-secondary text-sm font-medium animate-pulse">
        nimi li kama... — Cargando palabras...
      </p>
    </div>
  );
}
