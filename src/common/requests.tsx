export const ENDPOINT = {
  /**
   * Get popular movies with full details
   * @param page Page number (default: 1)
   * @param year Optional year filter
   */
  MOVIES_POPULAR: (page: number = 1, year?: string) => 
    `${import.meta.env.VITE_BASE_API}?apikey=${import.meta.env.VITE_API_KEY}&s=movie&type=movie&page=${page}${year ? `&y=${year}` : ''}`,
  
  /**
   * Get complete movie details by IMDb ID
   * @param id IMDb ID (e.g., "tt1375666")
   * @param fullPlot Get full plot (default: true)
   */
  MOVIE_DETAILS: (id: string, fullPlot: boolean = true) => 
    `${import.meta.env.VITE_BASE_API}?apikey=${import.meta.env.VITE_API_KEY}&i=${id}&plot=${fullPlot ? 'full' : 'short'}`,
  
  /**
   * Advanced movie search
   * @param query Search term
   * @param page Page number (default: 1)
   * @param year Release year
   * @param type movie/series/episode
   */
  SEARCH_MOVIES: (query: string, page: number = 1, year?: string, type?: 'movie' | 'series' | 'episode') => {
    const params = new URLSearchParams({
      apikey: import.meta.env.VITE_API_KEY,
      s: query,
      page: page.toString()
    });
    
    if (year) params.append('y', year);
    if (type) params.append('type', type);
    
    return `${import.meta.env.VITE_BASE_API}?${params.toString()}`;
  },
  
  /**
   * Get movies by multiple filters
   * @param title Movie title (optional)
   * @param year Release year (optional)
   * @param type movie/series/episode (optional)
   * @param page Page number (default: 1)
   */
  GET_MOVIES: (options: {
    title?: string;
    year?: string;
    type?: 'movie' | 'series' | 'episode';
    page?: number;
  } = {}) => {
    const params = new URLSearchParams({
      apikey: import.meta.env.VITE_API_KEY,
      s: options.title || 'movie',
      page: options.page?.toString() || '1'
    });
    
    if (options.year) params.append('y', options.year);
    if (options.type) params.append('type', options.type);
    
    return `${import.meta.env.VITE_BASE_API}?${params.toString()}`;
  }
};