import { Search, MapPin } from 'lucide-react';
import Button from './Button';

export default function SearchBar({
  query,
  onQueryChange,
  location,
  onLocationChange,
  onSubmit,
  queryPlaceholder = 'Search roles or skills',
  locationPlaceholder = 'City or Remote',
  showLocation = true,
  buttonLabel = 'Search'
}) {
  const handleSubmit = (e) => {
    e.preventDefault();
    if (onSubmit) onSubmit();
  };

  return (
    <form className="searchbar" onSubmit={handleSubmit}>
      <div className="searchbar-input-wrap">
        <Search size={16} strokeWidth={1.6} style={{ color: 'var(--text-muted)', flexShrink: 0 }} />
        <input
          type="text"
          value={query}
          onChange={(e) => onQueryChange(e.target.value)}
          placeholder={queryPlaceholder}
          aria-label={queryPlaceholder}
        />
      </div>
      {showLocation && onLocationChange && (
        <div className="searchbar-input-wrap">
          <MapPin size={16} strokeWidth={1.6} style={{ color: 'var(--text-muted)', flexShrink: 0 }} />
          <input
            type="text"
            value={location}
            onChange={(e) => onLocationChange(e.target.value)}
            placeholder={locationPlaceholder}
            aria-label={locationPlaceholder}
          />
        </div>
      )}
      <Button type="submit" size="md">
        {buttonLabel}
      </Button>
    </form>
  );
}
