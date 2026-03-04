'use client';

import { useRef, useState } from 'react';
import { useRouter } from 'next/navigation';
import { Search, MapPin, X } from 'lucide-react';
import { cn } from '@/lib/utils';
import { useSearch } from '@/hooks/useSearch';
import { getRatingColor } from '@/lib/utils';

interface SearchBarProps {
  placeholder?: string;
  className?: string;
  size?: 'default' | 'hero';
}

export default function SearchBar({ placeholder = 'Search by address, ZIP code, or landlord name…', className, size = 'default' }: SearchBarProps) {
  const router = useRouter();
  const { query, setQuery, results, loading } = useSearch();
  const [focused, setFocused] = useState(false);
  const inputRef = useRef<HTMLInputElement>(null);
  const showDropdown = focused && (results.length > 0 || (loading && query.length >= 2));

  function handleSelect(id: string) {
    setQuery('');
    setFocused(false);
    router.push(`/property/${id}`);
  }

  function handleSearch(e: React.FormEvent) {
    e.preventDefault();
    if (query.trim()) {
      router.push(`/search?q=${encodeURIComponent(query)}`);
      setFocused(false);
    }
  }

  return (
    <div className={cn('relative', className)}>
      <form onSubmit={handleSearch} role="search">
        <div
          className={cn(
            'flex items-center bg-white border rounded-input transition-all duration-150',
            focused
              ? 'border-radar-blue ring-2 ring-radar-blue/20 shadow-card'
              : 'border-mist shadow-card',
            size === 'hero' ? 'h-14' : 'h-11'
          )}
        >
          <Search className={cn('shrink-0 text-haze ml-4', size === 'hero' ? 'size-5' : 'size-4')} />
          <input
            ref={inputRef}
            type="search"
            value={query}
            onChange={e => setQuery(e.target.value)}
            onFocus={() => setFocused(true)}
            onBlur={() => setTimeout(() => setFocused(false), 150)}
            placeholder={placeholder}
            className={cn(
              'flex-1 bg-transparent border-0 outline-none text-slate-dark placeholder:text-haze px-3',
              size === 'hero' ? 'text-body-lg' : 'text-body'
            )}
            aria-label="Search properties and landlords"
            autoComplete="off"
          />
          {query && (
            <button
              type="button"
              onClick={() => { setQuery(''); inputRef.current?.focus(); }}
              className="p-2 mr-1 text-haze hover:text-storm rounded-btn hover:bg-pearl transition-colors"
              aria-label="Clear search"
            >
              <X className="size-4" />
            </button>
          )}
          <button
            type="submit"
            className={cn(
              'shrink-0 bg-radar-blue text-white font-heading font-semibold hover:bg-deep-radar transition-colors',
              size === 'hero' ? 'h-14 px-6 rounded-r-input text-body' : 'h-11 px-4 rounded-r-input text-sm'
            )}
          >
            Search
          </button>
        </div>
      </form>

      {/* Autocomplete dropdown */}
      {showDropdown && (
        <div className="absolute top-full left-0 right-0 mt-1 bg-white rounded-card border border-mist shadow-modal z-30 overflow-hidden">
          {loading && (
            <div className="px-4 py-3 text-sm text-haze">Searching…</div>
          )}
          {!loading && results.map(result => (
            <button
              key={result.id}
              type="button"
              onMouseDown={() => handleSelect(result.id)}
              className="w-full flex items-center gap-3 px-4 py-3 hover:bg-fog text-left transition-colors border-b border-mist last:border-b-0"
            >
              <MapPin className="size-4 text-haze shrink-0" />
              <div className="flex-1 min-w-0">
                <p className="text-body font-heading font-medium text-slate-dark truncate">{result.label}</p>
                <p className="text-sm text-haze">{result.sublabel}</p>
              </div>
              {result.avgRating !== undefined && (
                <div
                  className="shrink-0 font-heading font-bold text-sm px-2 py-0.5 rounded-badge"
                  style={{ color: getRatingColor(result.avgRating), backgroundColor: `${getRatingColor(result.avgRating)}15` }}
                >
                  {result.avgRating.toFixed(1)}
                </div>
              )}
            </button>
          ))}
          {!loading && results.length === 0 && query.length >= 2 && (
            <div className="px-4 py-3 text-sm text-haze">
              No results — <button type="button" onMouseDown={handleSearch as unknown as () => void} className="text-radar-blue hover:underline">search all</button>
            </div>
          )}
        </div>
      )}
    </div>
  );
}
