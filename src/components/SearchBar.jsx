export default function SearchBar({ searchTerm, onSearchChange, categoryFilter, onCategoryChange, filteredCount, totalCount }) {
  const categories = [
    { id: 'all', label: 'all', baseColor: 'text-text-primary border-surface-lighter bg-surface-lighter', activeColor: 'ring-2 ring-text-primary' },
    { id: 'core', label: 'core', baseColor: 'text-emerald-400 border-emerald-400/30 bg-emerald-400/10 hover:bg-emerald-400/20', activeColor: 'ring-2 ring-emerald-400' },
    { id: 'common', label: 'common', baseColor: 'text-blue-400 border-blue-400/30 bg-blue-400/10 hover:bg-blue-400/20', activeColor: 'ring-2 ring-blue-400' },
    { id: 'uncommon', label: 'uncommon', baseColor: 'text-amber-400 border-amber-400/30 bg-amber-400/10 hover:bg-amber-400/20', activeColor: 'ring-2 ring-amber-400' },
    { id: 'obscure', label: 'obscure', baseColor: 'text-violet-400 border-violet-400/30 bg-violet-400/10 hover:bg-violet-400/20', activeColor: 'ring-2 ring-violet-400' },
  ];

  return (
    <div className="flex flex-col gap-3">
      {/* Search input with count */}
      <div className="relative flex-1">
        <svg
          xmlns="http://www.w3.org/2000/svg"
          viewBox="0 0 20 20"
          fill="currentColor"
          width="18"
          height="18"
          className="absolute left-4 top-1/2 -translate-y-1/2 text-text-muted"
          aria-hidden="true"
        >
          <path fillRule="evenodd" d="M9 3.5a5.5 5.5 0 1 0 0 11 5.5 5.5 0 0 0 0-11ZM2 9a7 7 0 1 1 12.452 4.391l3.328 3.329a.75.75 0 1 1-1.06 1.06l-3.329-3.328A7 7 0 0 1 2 9Z" clipRule="evenodd" />
        </svg>
        <input
          type="text"
          value={searchTerm}
          onChange={(e) => onSearchChange(e.target.value)}
          placeholder="o alasa..."
          aria-label="Search toki pona words"
          id="search-words"
          className="w-full rounded-xl border border-surface-lighter bg-surface-light/50 py-3.5 pl-11 pr-24 text-sm text-text-primary placeholder:text-text-muted/50 transition-all duration-200 focus:border-primary/50 focus:bg-surface-light focus:ring-2 focus:ring-primary/20 focus:outline-none"
        />
        {totalCount !== undefined && (
          <span className="absolute right-4 top-1/2 -translate-y-1/2 text-xs text-text-muted font-medium">
            {filteredCount} / {totalCount}
          </span>
        )}
      </div>

      {/* Category pills */}
      <div className="flex flex-wrap gap-2 mt-1">
        {categories.map((cat) => {
          const isActive = categoryFilter === cat.id;
          return (
            <button
              key={cat.id}
              onClick={() => onCategoryChange(isActive && cat.id !== 'all' ? 'all' : cat.id)}
              className={`px-3 py-1 rounded-md text-xs font-medium border transition-all duration-200 ${cat.baseColor} ${isActive ? cat.activeColor : 'opacity-70 hover:opacity-100'}`}
              aria-pressed={isActive}
            >
              {cat.label}
            </button>
          );
        })}
      </div>
    </div>
  );
}
