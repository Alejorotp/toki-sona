import { useFavorites } from '../context/FavoritesContext';
import WordCard from '../components/WordCard';
import EmptyState from '../components/EmptyState';

export default function FavoritesPage() {
  const { favorites } = useFavorites();

  return (
    <section className="mx-auto max-w-[1400px] px-4 py-12 sm:px-6 lg:px-8">
      <div className="mb-8 text-center">
        <h1 className="text-3xl font-bold text-text-primary">
          kulupu olin <span className="text-primary">(Favorites)</span>
        </h1>
        <p className="mt-2 text-text-secondary">
          {favorites.length > 0
            ? `You have ${favorites.length} saved word${favorites.length !== 1 ? 's' : ''}`
            : 'Your personal collection of words'}
        </p>
      </div>

      {favorites.length === 0 ? (
        <EmptyState
          type="favorites"
          message="nimi ala li lon kulupu olin — You have no saved favorite words."
          actionLabel="Explore to add"
          actionTo="/explorar"
        />
      ) : (
        <div className="grid grid-cols-1 gap-8 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4">
          {favorites.map((word) => (
            <WordCard key={word.id} word={word} />
          ))}
        </div>
      )}
    </section>
  );
}
