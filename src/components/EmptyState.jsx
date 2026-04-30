import { Link } from 'react-router-dom';

export default function EmptyState({ type = 'search', message, actionLabel, actionTo }) {
  const configs = {
    search: {
      icon: (
        <svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 24 24" width="56" height="56" fill="none" stroke="currentColor" strokeWidth="1.5" className="text-text-muted" aria-hidden="true">
          <path strokeLinecap="round" strokeLinejoin="round" d="m21 21-5.197-5.197m0 0A7.5 7.5 0 1 0 5.196 5.196a7.5 7.5 0 0 0 10.607 10.607Z" />
        </svg>
      ),
      defaultMessage: 'No words found matching your search.',
    },
    favorites: {
      icon: (
        <svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 24 24" width="56" height="56" fill="none" stroke="currentColor" strokeWidth="1.5" className="text-text-muted" aria-hidden="true">
          <polygon points="12 2 15.09 8.26 22 9.27 17 14.14 18.18 21.02 12 17.77 5.82 21.02 7 14.14 2 9.27 8.91 8.26 12 2" />
        </svg>
      ),
      defaultMessage: 'You have no saved favorite words.',
    },
  };

  const config = configs[type] || configs.search;

  return (
    <div className="flex flex-col items-center justify-center py-20 gap-4">
      <div className="opacity-40">
        {config.icon}
      </div>
      <p className="text-text-secondary text-sm text-center max-w-sm">
        {message || config.defaultMessage}
      </p>
      {actionLabel && actionTo && (
        <Link
          to={actionTo}
          className="mt-2 rounded-xl bg-primary/10 px-6 py-2.5 text-sm font-semibold text-primary transition-all duration-200 hover:bg-primary/20 hover:scale-105 active:scale-95"
        >
          {actionLabel}
        </Link>
      )}
    </div>
  );
}
