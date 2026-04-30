import { useRef } from 'react';
import { Link } from 'react-router-dom';
import { useFavorites } from '../context/FavoritesContext';
import { useToast } from '../context/ToastContext';

export default function WordCard({ word }) {
  const { isFavorite, addFavorite, removeFavorite } = useFavorites();
  const { addToast } = useToast();
  const favorited = isFavorite(word.id);

  const dialogRef = useRef(null);

  const handleToggleFavorite = (e) => {
    e.preventDefault();
    e.stopPropagation();
    if (favorited) {
      // Instead of removing directly, show the confirmation modal
      dialogRef.current?.showModal();
    } else {
      addFavorite(word);
      addToast('Word added to favorites', 'success');
    }
  };

  const confirmDelete = (e) => {
    e.preventDefault();
    e.stopPropagation();
    removeFavorite(word.id);
    addToast('Word removed from favorites', 'info');
    dialogRef.current?.close();
  };

  const cancelDelete = (e) => {
    e.preventDefault();
    e.stopPropagation();
    dialogRef.current?.close();
  };

  const categoryColors = {
    core: 'border-t-emerald-500',
    common: 'border-t-blue-500',
    uncommon: 'border-t-amber-500',
    obscure: 'border-t-violet-500',
  };

  const categoryColor = categoryColors[word.usage_category] || 'border-t-surface-lighter';
  const definition = word.translations?.definition || '';
  const shortDef = definition.length > 120 ? definition.slice(0, 120) + '…' : definition;

  // nimi.li format: category - book
  const metaText = `${word.usage_category}${word.book ? ` · ${word.book}` : ''}`;

  return (
    <Link
      to={`/explorar/${word.id}`}
      className="group relative flex flex-col min-h-[160px] rounded-xl bg-surface-card p-5 border border-surface-lighter/50 transition-all duration-300 hover:border-surface-lighter hover:bg-surface-lighter/10 hover:shadow-lg hover:-translate-y-0.5 overflow-hidden text-left"
      aria-label={`View details for ${word.word}`}
    >
      {/* Top left color cut indicator */}
      <div 
        className={`absolute top-0 left-0 w-0 h-0 border-t-[16px] border-r-[16px] border-r-transparent ${categoryColor}`} 
        aria-hidden="true"
      />

      <div className="flex justify-between items-start w-full">
        <h3 className="text-xl font-bold text-text-primary group-hover:text-primary transition-colors duration-200">
          {word.word}
        </h3>
        
        <div className="flex items-center gap-3">
          {/* sitelen emosi or pona */}
          {word.representations?.sitelen_emosi && (
            <span className="text-xl text-text-secondary" aria-label="sitelen">
              {word.representations.sitelen_emosi}
            </span>
          )}
          
          {/* Favorite button */}
          <button
            onClick={handleToggleFavorite}
            className={`transition-all duration-200 ${
              favorited
                ? 'text-warning scale-110'
                : 'text-text-muted/40 hover:text-warning hover:scale-110'
            }`}
            aria-label={favorited ? `Remove ${word.word} from favorites` : `Add ${word.word} to favorites`}
          >
            <svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 24 24" width="20" height="20" fill={favorited ? 'currentColor' : 'none'} stroke="currentColor" strokeWidth="2" aria-hidden="true">
              <polygon points="12 2 15.09 8.26 22 9.27 17 14.14 18.18 21.02 12 17.77 5.82 21.02 7 14.14 2 9.27 8.91 8.26 12 2" />
            </svg>
          </button>
        </div>
      </div>

      {/* Meta text (category and book) */}
      <div className="mt-1 text-xs text-text-muted">
        {metaText}
      </div>

      {/* Definition */}
      <p className="mt-3 text-sm leading-relaxed text-text-secondary flex-1">
        {shortDef}
      </p>

      {/* Delete Confirmation Modal */}
      <dialog
        ref={dialogRef}
        onClick={(e) => e.stopPropagation()}
        className="m-auto rounded-2xl border border-surface-lighter/50 bg-surface-card p-0 shadow-2xl backdrop:bg-black/70 backdrop:backdrop-blur-sm max-w-sm w-[calc(100%-2rem)] sm:w-full"
        aria-labelledby={`delete-title-${word.id}`}
      >
        <div className="p-8 text-center flex flex-col items-center">
          <div className="text-5xl mb-4 text-error" aria-hidden="true">💔</div>
          <h2 id={`delete-title-${word.id}`} className="text-xl font-bold text-text-primary">
            Remove from favorites?
          </h2>
          <p className="mt-3 text-sm text-text-secondary leading-relaxed">
            Are you sure you want to remove <strong className="text-primary">{word.word}</strong> from your favorites?
          </p>
          <div className="mt-6 flex flex-col w-full gap-3">
            <button
              onClick={confirmDelete}
              className="w-full rounded-full bg-error/20 py-3 text-sm font-bold text-error border border-error/30 transition-all duration-200 hover:bg-error hover:text-white hover:scale-[1.02] active:scale-95 cursor-pointer"
            >
              Yes, remove it
            </button>
            <button
              onClick={cancelDelete}
              className="w-full rounded-full bg-surface-lighter py-3 text-sm font-semibold text-text-primary transition-all duration-200 hover:bg-surface-lighter/80 hover:scale-[1.02] active:scale-95 cursor-pointer"
            >
              Cancel
            </button>
          </div>
        </div>
      </dialog>
    </Link>
  );
}
