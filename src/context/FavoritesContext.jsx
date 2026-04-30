import { createContext, useContext, useState, useEffect } from 'react';

const FavoritesContext = createContext();

export function FavoritesProvider({ children }) {
  const [favorites, setFavorites] = useState(() => {
    try {
      const stored = localStorage.getItem('tokipedia-favorites');
      return stored ? JSON.parse(stored) : [];
    } catch {
      return [];
    }
  });

  useEffect(() => {
    localStorage.setItem('tokipedia-favorites', JSON.stringify(favorites));
  }, [favorites]);

  const addFavorite = (word) => {
    setFavorites((prev) => {
      if (prev.some((w) => w.id === word.id)) return prev;
      return [...prev, word];
    });
  };

  const removeFavorite = (id) => {
    setFavorites((prev) => prev.filter((w) => w.id !== id));
  };

  const isFavorite = (id) => favorites.some((w) => w.id === id);

  return (
    <FavoritesContext.Provider value={{ favorites, addFavorite, removeFavorite, isFavorite }}>
      {children}
    </FavoritesContext.Provider>
  );
}

export function useFavorites() {
  const context = useContext(FavoritesContext);
  if (!context) {
    throw new Error('useFavorites must be used within a FavoritesProvider');
  }
  return context;
}
