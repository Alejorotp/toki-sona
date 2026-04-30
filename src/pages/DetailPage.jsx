import { useState, useEffect } from 'react';
import { useParams, Link } from 'react-router-dom';
import { useFavorites } from '../context/FavoritesContext';
import { useToast } from '../context/ToastContext';
import ConfirmDialog from '../components/ConfirmDialog';
import Loading from '../components/Loading';
import ErrorState from '../components/ErrorState';

export default function DetailPage() {
  const { wordId } = useParams();
  const { isFavorite, addFavorite, removeFavorite } = useFavorites();
  const { addToast } = useToast();
  const [word, setWord] = useState(null);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);
  const [showConfirm, setShowConfirm] = useState(false);

  const fetchWord = async () => {
    setLoading(true);
    setError(null);
    try {
      const response = await fetch(`https://api.linku.la/v2/words/${wordId}?lang=en`);
      if (!response.ok) throw new Error(`HTTP error: ${response.status}`);
      const json = await response.json();
      setWord(json.data || json);
    } catch (err) {
      setError(err.message);
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    fetchWord();
  }, [wordId]);

  const favorited = word ? isFavorite(word.id) : false;

  const handleToggleFavorite = () => {
    if (favorited) {
      setShowConfirm(true);
    } else {
      addFavorite(word);
      addToast('Word added to favorites', 'success');
    }
  };

  const handleConfirmRemove = () => {
    removeFavorite(word.id);
    setShowConfirm(false);
    addToast('Word removed from favorites', 'info');
  };

  const categoryColors = {
    core: 'bg-primary/20 text-primary border-primary/30',
    common: 'bg-info/20 text-info border-info/30',
    uncommon: 'bg-warning/20 text-warning border-warning/30',
    obscure: 'bg-text-muted/20 text-text-muted border-text-muted/30',
  };

  if (loading) return <div className="mx-auto max-w-4xl px-4 py-8"><Loading /></div>;
  if (error) return <div className="mx-auto max-w-4xl px-4 py-8"><ErrorState message={error} onRetry={fetchWord} /></div>;
  if (!word) return null;

  return (
    <section className="mx-auto max-w-4xl px-4 py-8 sm:px-6 lg:px-8">
      {/* Back link */}
      <div className="flex justify-center mb-6">
        <Link
          to="/explorar"
          className="inline-flex items-center gap-2 text-sm text-text-secondary hover:text-primary transition-colors duration-200"
          aria-label="Back to word list"
        >
          <svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 20 20" fill="currentColor" width="16" height="16" aria-hidden="true">
            <path fillRule="evenodd" d="M17 10a.75.75 0 0 1-.75.75H5.612l4.158 3.96a.75.75 0 1 1-1.04 1.08l-5.5-5.25a.75.75 0 0 1 0-1.08l5.5-5.25a.75.75 0 1 1 1.04 1.08L5.612 9.25H16.25A.75.75 0 0 1 17 10Z" clipRule="evenodd" />
          </svg>
          Back to list
        </Link>
      </div>

      {/* Main card */}
      <article className="rounded-2xl border border-surface-lighter/50 bg-surface-card p-6 sm:p-8 backdrop-blur-sm">
        {/* Header */}
        <div className="flex flex-col items-center text-center gap-4">
          <div className="flex flex-col items-center gap-4">
            {/* Word glyph image */}
            {word.image && (
              <div className="flex-shrink-0 w-24 h-24 rounded-xl bg-surface-lighter/50 p-3 flex items-center justify-center">
                <img
                  src={word.image}
                  alt={`Sitelen pona of ${word.word}`}
                  className="w-full h-full object-contain invert opacity-80"
                  loading="lazy"
                />
              </div>
            )}
            <div>
              <h1 className="text-4xl sm:text-5xl font-bold text-text-primary">{word.word}</h1>
              {word.representations?.sitelen_emosi && (
                <span className="text-2xl mt-1 inline-block" aria-label={`Emoji: ${word.representations.sitelen_emosi}`}>
                  {word.representations.sitelen_emosi}
                </span>
              )}
            </div>
          </div>
          <span className={`inline-flex w-fit items-center rounded-full border px-3 py-1 text-sm font-medium ${categoryColors[word.usage_category] || categoryColors.obscure}`}>
            {word.usage_category}
          </span>
        </div>

        {/* Definition */}
        <div className="mt-12 text-center">
          <h2 className="text-sm font-semibold text-text-muted uppercase tracking-wider mb-2">Definition</h2>
          <p className="text-lg text-text-primary leading-relaxed">
            {word.translations?.definition || 'No definition available.'}
          </p>
        </div>

        {/* Commentary */}
        {word.translations?.commentary && (
          <div className="mt-8 text-center">
            <h2 className="text-sm font-semibold text-text-muted uppercase tracking-wider mb-2">Commentary</h2>
            <p className="text-sm text-text-secondary leading-relaxed bg-surface-lighter/30 rounded-xl p-6 border border-surface-lighter/50">
              {word.translations.commentary}
            </p>
          </div>
        )}

        {/* Details grid */}
        <div className="mt-8 grid grid-cols-1 sm:grid-cols-2 gap-6">
          {/* Etymology */}
          <div className="rounded-xl bg-surface-lighter/30 p-6 border border-surface-lighter/50 text-center">
            <h3 className="text-xs font-semibold text-text-muted uppercase tracking-wider mb-1">Etymology</h3>
            <p className="text-sm text-text-primary">{word.translations?.etymology || 'Unknown'}</p>
          </div>

          {/* Source language */}
          <div className="rounded-xl bg-surface-lighter/30 p-6 border border-surface-lighter/50 text-center">
            <h3 className="text-xs font-semibold text-text-muted uppercase tracking-wider mb-1">Source Language</h3>
            <p className="text-sm text-text-primary">{word.source_language || 'Unknown'}</p>
          </div>

          {/* Book */}
          <div className="rounded-xl bg-surface-lighter/30 p-6 border border-surface-lighter/50 text-center">
            <h3 className="text-xs font-semibold text-text-muted uppercase tracking-wider mb-1">Book</h3>
            <p className="text-sm text-text-primary">{word.book || 'N/A'}</p>
          </div>

          {/* Author */}
          <div className="rounded-xl bg-surface-lighter/30 p-6 border border-surface-lighter/50 text-center">
            <h3 className="text-xs font-semibold text-text-muted uppercase tracking-wider mb-1">Creator(s)</h3>
            <p className="text-sm text-text-primary">{word.author?.join(', ') || 'Unknown'}</p>
          </div>
        </div>

        {/* pu definition if available */}
        {word.pu_verbatim?.en && (
          <div className="mt-8 text-center">
            <h2 className="text-sm font-semibold text-text-muted uppercase tracking-wider mb-2">Official Definition (pu)</h2>
            <p className="text-sm text-primary font-medium bg-primary/5 rounded-xl p-6 border border-primary/10">
              {word.pu_verbatim.en}
            </p>
          </div>
        )}

        {/* Favorite button */}
        <div className="mt-12 pt-8 border-t border-surface-lighter/50 flex justify-center">
          <button
            onClick={handleToggleFavorite}
            className={`w-full sm:w-auto inline-flex items-center justify-center gap-2 rounded-2xl px-10 py-4 text-base font-semibold transition-all duration-300 hover:scale-105 active:scale-95 ${
              favorited
                ? 'bg-warning/10 text-warning border border-warning/30 hover:bg-warning/20'
                : 'bg-primary text-surface-card shadow-lg shadow-primary/25 hover:bg-primary-dark hover:shadow-xl'
            }`}
            aria-label={favorited ? `Remove ${word.word} from favorites` : `Add ${word.word} to favorites`}
          >
            <svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 24 24" width="20" height="20" fill={favorited ? 'currentColor' : 'none'} stroke="currentColor" strokeWidth="2" aria-hidden="true">
              <polygon points="12 2 15.09 8.26 22 9.27 17 14.14 18.18 21.02 12 17.77 5.82 21.02 7 14.14 2 9.27 8.91 8.26 12 2" />
            </svg>
            {favorited ? 'Remove from favorites' : 'Add to favorites'}
          </button>
        </div>
      </article>

      {/* Confirm dialog for removing favorite */}
      <ConfirmDialog
        open={showConfirm}
        title="Remove from favorites?"
        message={`Are you sure you want to remove "${word.word}" from your favorites?`}
        onConfirm={handleConfirmRemove}
        onCancel={() => setShowConfirm(false)}
      />
    </section>
  );
}
