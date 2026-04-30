import { NavLink } from 'react-router-dom';
import { useFavorites } from '../context/FavoritesContext';

export default function Navbar() {
  const { favorites } = useFavorites();

  const linkClass = ({ isActive }) =>
    `relative px-3 py-2 text-sm font-medium rounded-lg transition-all duration-200 ${
      isActive
        ? 'text-primary bg-primary/10'
        : 'text-text-secondary hover:text-text-primary hover:bg-surface-lighter/50'
    }`;

  return (
    <header role="banner" className="sticky top-0 z-50 border-b border-surface-lighter/50 bg-surface/80 backdrop-blur-xl">
      <nav role="navigation" aria-label="Main navigation" className="mx-auto flex flex-col sm:flex-row max-w-7xl items-center justify-between gap-4 sm:gap-12 px-4 py-4 sm:px-6 lg:px-8">
        <NavLink to="/" aria-label="Home - TokiSona" className="flex items-center gap-2 group">
          {/* SVG inline: sitelen pona glyph estilizado */}
          <svg
            xmlns="http://www.w3.org/2000/svg"
            viewBox="0 0 48 48"
            width="36"
            height="36"
            aria-hidden="true"
            className="transition-transform duration-300 group-hover:scale-110"
          >
            <circle cx="24" cy="24" r="22" fill="none" stroke="currentColor" strokeWidth="2" className="text-primary" />
            <circle cx="24" cy="16" r="6" fill="currentColor" className="text-primary" />
            <path d="M24 24 L14 38 L34 38 Z" fill="currentColor" className="text-primary-light" />
            <circle cx="16" cy="28" r="3" fill="currentColor" className="text-secondary" />
            <circle cx="32" cy="28" r="3" fill="currentColor" className="text-secondary" />
          </svg>
          <span className="text-xl font-bold tracking-tight">
            <span className="text-primary">Toki</span>
            <span className="text-text-primary">Sona</span>
          </span>
        </NavLink>

        <div className="flex flex-wrap justify-center items-center gap-2 sm:gap-4">
          <NavLink to="/" className={linkClass} end>
            Home
          </NavLink>
          <NavLink to="/explorar" className={linkClass}>
            Explore
          </NavLink>
          <NavLink to="/favoritos" className={linkClass}>
            <span className="flex items-center gap-1.5">
              Favorites
              {favorites.length > 0 && (
                <span className="flex h-5 min-w-5 items-center justify-center rounded-full bg-secondary px-1.5 text-xs font-bold text-surface-light">
                  {favorites.length}
                </span>
              )}
            </span>
          </NavLink>
          <NavLink to="/contacto" className={linkClass}>
            Contact
          </NavLink>
        </div>
      </nav>
    </header>
  );
}
