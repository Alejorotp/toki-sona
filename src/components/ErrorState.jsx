export default function ErrorState({ message, onRetry }) {
  return (
    <div className="flex flex-col items-center justify-center py-20 gap-4" role="alert">
      {/* Warning icon SVG */}
      <svg
        xmlns="http://www.w3.org/2000/svg"
        viewBox="0 0 24 24"
        width="56"
        height="56"
        fill="none"
        stroke="currentColor"
        strokeWidth="1.5"
        className="text-error"
        aria-hidden="true"
      >
        <path strokeLinecap="round" strokeLinejoin="round" d="M12 9v3.75m-9.303 3.376c-.866 1.5.217 3.374 1.948 3.374h14.71c1.73 0 2.813-1.874 1.948-3.374L13.949 3.378c-.866-1.5-3.032-1.5-3.898 0L2.697 16.126ZM12 15.75h.007v.008H12v-.008Z" />
      </svg>
      <div className="text-center">
        <h3 className="text-lg font-semibold text-text-primary">pakala! — Something went wrong!</h3>
        <p className="mt-1 text-sm text-text-secondary max-w-md">
          {message || 'There was a problem connecting to the API. Check your internet connection.'}
        </p>
      </div>
      {onRetry && (
        <button
          onClick={onRetry}
          className="mt-2 rounded-xl bg-error/10 px-6 py-2.5 text-sm font-semibold text-error transition-all duration-200 hover:bg-error/20 hover:scale-105 active:scale-95"
          aria-label="Retry loading data"
        >
          Retry
        </button>
      )}
    </div>
  );
}
