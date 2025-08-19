// export const ENDPOINT = {
//   /**
//    * Get popular movies
//    * @param page Page number (default: 1)
//    */
//   MOVIES_POPULAR: (page: number = 1): string => 
//     `${import.meta.env.VITE_BASE_API}?apikey=${import.meta.env.VITE_API_KEY}&s=movie&type=movie&page=${page}`,
  
//   /**
//    * Get top rated movies
//    * @param page Page number (default: 1)
//    */
//   MOVIES_TOP_RATED: (page: number = 1): string =>
//     `${import.meta.env.VITE_BASE_API}?apikey=${import.meta.env.VITE_API_KEY}&s=top&type=movie&page=${page}`,
  
//   /**
//    * Get now playing movies
//    * @param page Page number (default: 1)
//    */
//   MOVIES_NOW_PLAYING: (page: number = 1): string => {
//     const currentYear = new Date().getFullYear();
//     return `${import.meta.env.VITE_BASE_API}?apikey=${import.meta.env.VITE_API_KEY}&s=movie&type=movie&y=${currentYear}&page=${page}`;
//   },

//   /**
//    * Get movie details by ID
//    * @param id Movie ID
//    */
//   MOVIE_DETAILS: (id: string): string =>
//     `${import.meta.env.VITE_BASE_API}?apikey=${import.meta.env.VITE_API_KEY}&i=${id}`,

//   /**
//    * Get movie videos
//    * @param movie_id Movie ID
//    */
//   MOVIES_VIDEO: (movie_id: string): string =>
//     `${import.meta.env.VITE_BASE_API}?apikey=${import.meta.env.VITE_API_KEY}&i=${movie_id}&append_to_response=videos`,

//   /**
//    * Search movies
//    * @param query Search term
//    * @param page Page number (default: 1)
//    */
//   SEARCH_MOVIES: (query: string, page: number = 1): string =>
//     `${import.meta.env.VITE_BASE_API}?apikey=${import.meta.env.VITE_API_KEY}&s=${query}&page=${page}`
// };

// endpoints.ts
export const ENDPOINT = {
  MOVIES_POPULAR: (page: number = 1): string => 
    `${import.meta.env.VITE_BASE_API}?apikey=${import.meta.env.VITE_API_KEY}&s=movie&type=movie&page=${page}`,
  
  MOVIES_TOP_RATED: (page: number = 1): string =>
    `${import.meta.env.VITE_BASE_API}?apikey=${import.meta.env.VITE_API_KEY}&s=top&type=movie&page=${page}`,
  
  MOVIES_NOW_PLAYING: (page: number = 1): string => {
    const currentYear = new Date().getFullYear();
    return `${import.meta.env.VITE_BASE_API}?apikey=${import.meta.env.VITE_API_KEY}&s=movie&type=movie&y=${currentYear}&page=${page}`;
  },

  MOVIE_DETAILS: (id: string): string =>
    `${import.meta.env.VITE_BASE_API}?apikey=${import.meta.env.VITE_API_KEY}&i=${id}`,

  MOVIES_VIDEO: (movie_id: string): string =>
    `${import.meta.env.VITE_BASE_API}?apikey=${import.meta.env.VITE_API_KEY}&i=${movie_id}&append_to_response=videos`,

  SEARCH_MOVIES: (query: string, page: number = 1): string =>
    `${import.meta.env.VITE_BASE_API}?apikey=${import.meta.env.VITE_API_KEY}&s=${query}&page=${page}`
};