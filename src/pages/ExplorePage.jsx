import { useState, useEffect, useMemo } from 'react';
import WordCard from '../components/WordCard';
import SearchBar from '../components/SearchBar';
import Loading from '../components/Loading';
import ErrorState from '../components/ErrorState';
import EmptyState from '../components/EmptyState';

export default function ExplorePage() {
  const [words, setWords] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);
  const [searchTerm, setSearchTerm] = useState('');
  const [categoryFilter, setCategoryFilter] = useState('all');

  const fetchWords = async () => {
    setLoading(true);
    setError(null);
    try {
      const response = await fetch('https://api.linku.la/v2/words?lang=en');
      if (!response.ok) throw new Error(`HTTP error: ${response.status}`);
      const data = await response.json();
      // The API returns an object with word IDs as keys — convert to array
      const wordsArray = Object.values(data).filter((w) => !w.deprecated);
      setWords(wordsArray);
    } catch (err) {
      setError(err.message);
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    fetchWords();
  }, []);

  // Real-time filtering
  const filteredWords = useMemo(() => {
    return words.filter((word) => {
      // Category filter
      if (categoryFilter !== 'all' && word.usage_category !== categoryFilter) {
        return false;
      }
      // Search filter (by word name or definition)
      if (searchTerm.trim()) {
        const term = searchTerm.toLowerCase();
        const matchesWord = word.word.toLowerCase().includes(term);
        const matchesDef = word.translations?.definition?.toLowerCase().includes(term);
        const matchesEtymology = word.translations?.etymology?.toLowerCase().includes(term);
        return matchesWord || matchesDef || matchesEtymology;
      }
      return true;
    });
  }, [words, searchTerm, categoryFilter]);

  return (
    <section className="mx-auto max-w-[1400px] px-4 py-12 sm:px-6 lg:px-8">
      {/* Header */}
      <div className="mb-8 text-center">
        <h1 className="text-3xl font-bold text-text-primary">
          Explore Words{' '}
          <span className="text-primary">(nimi)</span>
        </h1>
        <p className="mt-2 text-text-secondary">
          Search and filter the complete dictionary of toki pona
        </p>
      </div>

      {/* Search and Filters */}
      <div className="mb-8">
        <SearchBar
          searchTerm={searchTerm}
          onSearchChange={setSearchTerm}
          categoryFilter={categoryFilter}
          onCategoryChange={setCategoryFilter}
          filteredCount={filteredWords.length}
          totalCount={words.length}
        />
      </div>

      {/* Content */}
      {loading && <Loading />}
      {error && <ErrorState message={error} onRetry={fetchWords} />}
      {!loading && !error && filteredWords.length === 0 && (
        <EmptyState
          type="search"
          message={`No words found for "${searchTerm}".`}
        />
      )}
      {!loading && !error && filteredWords.length > 0 && (
        <div className="grid grid-cols-1 gap-8 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4">
          {filteredWords.map((word) => (
            <WordCard key={word.id} word={word} />
          ))}
        </div>
      )}
    </section>
  );
}
