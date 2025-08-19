import { MagnifyingGlassIcon, FunnelIcon } from "@heroicons/react/24/outline";
import { useState, useRef, useEffect } from "react";
import { fetchRequest } from "../common/api";
import { ENDPOINT } from "../common/endpoints";
import { debounce } from "lodash";
import type { Movie } from "./Banner";
import MovieCard from "./movie-card";

type SearchResult = {
  Search: never[];
  Error: string;
  results: Movie[];
  totalResults: string;
  Response: string;
};

type FilterOptions = {
  type: 'movie' | 'series' | 'episode' | 'all';
  year: string;
};

export default function SearchBar() {
  const [open, setOpen] = useState(false);
  const [searchQuery, setSearchQuery] = useState("");
  const [results, setResults] = useState<Movie[]>([]);
  const [isSearching, setIsSearching] = useState(false);
  const [error, setError] = useState("");
  const [showFilters, setShowFilters] = useState(false);
  const [filters, setFilters] = useState<FilterOptions>({
    type: 'all',
    year: ''
  });
  
  const inputRef = useRef<HTMLInputElement>(null);
  const resultsRef = useRef<HTMLDivElement>(null);
  const filtersRef = useRef<HTMLDivElement>(null);

  const debouncedSearch = useRef(
    debounce(async (query: string) => {
      if (query.length < 3) {
        setResults([]);
        return;
      }

      setIsSearching(true);
      setError("");

      try {
        let endpoint = ENDPOINT.SEARCH_MOVIES(query);
        
        // Add filters to the endpoint if they're set
        if (filters.type !== 'all') {
          endpoint += `&type=${filters.type}`;
        }
        if (filters.year) {
          endpoint += `&y=${filters.year}`;
        }

        const response = await fetchRequest<SearchResult>(endpoint);
        
        if (response.Response === "True") {
          setResults(response.Search || []);
          setTimeout(() => {
            resultsRef.current?.scrollTo(0, 0);
          }, 0);
        } else {
          setError(response.Error || "No results found");
          setResults([]);
        }
      } catch (err) {
        setError("Failed to search. Please try again.");
        console.error("Search error:", err);
        setResults([]);
      } finally {
        setIsSearching(false);
      }
    }, 500)
  ).current;

  function handleOutsideClick(event: MouseEvent) {
    const target = event.target as HTMLElement;
    if (!target.closest('#search-container') && !target.closest('#search-button')) {
      setOpen(false);
      setShowFilters(false);
    }
  }

  function toggleSearch(event: React.MouseEvent) {
    event.stopPropagation();
    setOpen(!open);
    if (!open) {
      setTimeout(() => {
        inputRef.current?.focus();
      }, 0);
    } else {
      setSearchQuery("");
      setResults([]);
      setShowFilters(false);
    }
  }

  function toggleFilters() {
    setShowFilters(!showFilters);
  }

  function handleSearch(event: React.FormEvent) {
    event.preventDefault();
    if (searchQuery.trim()) {
      debouncedSearch(searchQuery.trim());
    }
  }

  function handleFilterChange(key: keyof FilterOptions, value: string) {
    setFilters(prev => ({
      ...prev,
      [key]: value
    }));
    
    // Trigger new search if there's an active query
    if (searchQuery.trim().length >= 3) {
      debouncedSearch(searchQuery.trim());
    }
  }

  useEffect(() => {
    if (open && searchQuery) {
      debouncedSearch(searchQuery);
    } else {
      setResults([]);
    }

    return () => {
      debouncedSearch.cancel();
    };
  }, [searchQuery, open, debouncedSearch, filters]);

  useEffect(() => {
    if (open) {
      window.addEventListener("click", handleOutsideClick);
    }
    return () => {
      window.removeEventListener("click", handleOutsideClick);
    };
  }, [open]);

  return (
    <section id="search-container" className="flex items-center relative">
      {open ? (
        <form 
          onSubmit={handleSearch}
          className="flex items-center gap-2 bg-black/80 rounded-full px-4 py-2 transition-all duration-300 z-50"
        >
          <button 
            type="button"
            id="search-button"
            onClick={toggleSearch}
            className="h-8 w-8 flex items-center justify-center"
          >
            <MagnifyingGlassIcon className="h-5 w-5 text-white" />
          </button>
          <input
            ref={inputRef}
            type="text"
            value={searchQuery}
            onChange={(e) => setSearchQuery(e.target.value)}
            className="bg-transparent text-white outline-none w-64 placeholder-gray-400"
            placeholder="Titles, people, genres"
            autoComplete="off"
          />
          
          {/* Filter button */}
          <button
            type="button"
            onClick={(e) => {
              e.stopPropagation();
              toggleFilters();
            }}
            className={`h-8 w-8 flex items-center justify-center rounded-full transition-colors ${
              showFilters ? 'bg-netflix-red' : 'hover:bg-white/20'
            }`}
          >
            <FunnelIcon className="h-4 w-4 text-white" />
          </button>
          
          {isSearching && (
            <div className="ml-2 h-5 w-5 border-2 border-netflix-red border-t-transparent rounded-full animate-spin" />
          )}
        </form>
      ) : (
        <button 
          id="search-button"
          onClick={toggleSearch}
          className="h-10 w-10 flex items-center justify-center hover:bg-white/10 rounded-full transition-colors"
        >
          <MagnifyingGlassIcon className="h-5 w-5 text-white" />
        </button>
      )}

      {/* Filter Dropdown */}
      {showFilters && (
        <div 
          ref={filtersRef}
          className="absolute top-full right-0 mt-2 w-64 bg-netflix-dark border border-netflix-gray-dark rounded-md shadow-lg z-50 p-4"
          onClick={(e) => e.stopPropagation()}
        >
          <h3 className="text-white font-medium mb-3">Filters</h3>
          
          <div className="mb-4">
            <label className="block text-netflix-gray text-sm mb-1">Type</label>
            <select
              value={filters.type}
              onChange={(e) => handleFilterChange('type', e.target.value)}
              className="w-full bg-netflix-gray-dark text-white rounded p-2 text-sm"
            >
              <option value="all">All</option>
              <option value="movie">Movies</option>
              <option value="series">TV Shows</option>
              <option value="episode">Episodes</option>
            </select>
          </div>
          
          <div>
            <label className="block text-netflix-gray text-sm mb-1">Year</label>
            <input
              type="text"
              value={filters.year}
              onChange={(e) => handleFilterChange('year', e.target.value)}
              placeholder="e.g. 2020"
              className="w-full bg-netflix-gray-dark text-white rounded p-2 text-sm"
            />
          </div>
        </div>
      )}

      {/* Search Results Dropdown */}
      {open && (results.length > 0 || error) && (
        <div 
          ref={resultsRef}
          className="absolute top-full left-0 mt-2 w-full max-w-4xl bg-netflix-dark border border-netflix-gray-dark rounded-md shadow-lg max-h-[80vh] overflow-y-auto z-40"
        >
          {error ? (
            <div className="p-4 text-netflix-gray">
              {error}
            </div>
          ) : (
            <div className="grid grid-cols-2 sm:grid-cols-3 md:grid-cols-4 lg:grid-cols-5 gap-4 p-4">
              {results.map((movie) => (
                <MovieCard 
                  key={movie.imdbID}
                  id={movie.imdbID}
                  poster_path={movie.Poster !== "N/A" ? movie.Poster : ""}
                  title={movie.Title}
                />
              ))}
            </div>
          )}
        </div>
      )}
    </section>
  );
}