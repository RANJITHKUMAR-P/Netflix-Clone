import { ENDPOINT } from "./endpoints";

export interface MovieShort {
  Title: string;
  Year: string;
  imdbID: string;
  Type: string;
  Poster: string;
}

export interface MovieVideoResponse {
  id: string;
  results: MovieVideoInfo[];
}
export interface MovieFull {
  Title: string;
  Year: string;
  Rated: string;
  Released: string;
  Runtime: string;
  Genre: string;
  Director: string;
  Writer: string;
  Actors: string;
  Plot: string;
  Language: string;
  Country: string;
  Awards: string;
  Poster: string;
  Ratings: {
    Source: string;
    Value: string;
  }[];
  Metascore: string;
  imdbRating: string;
  imdbVotes: string;
  imdbID: string;
  Type: string;
  DVD: string;
  BoxOffice: string;
  Production: string;
  Website: string;
  Response: string;
}

export interface MovieResponse {
  Search: MovieShort[];
  totalResults: string;
  Response: string;
  Error?: string;
}

export interface MovieVideoInfo {
  key: string;
  site: string;
  type: string;
  official: boolean;
}

export async function fetchRequest<T>(url: string): Promise<T> {
  const response = await fetch(url);
  
  if (!response.ok) {
    throw new Error(`API request failed with status ${response.status}`);
  }

  const data = await response.json();


 
  if (data.Response === "False") {
    throw new Error(data.Error || 'API request failed');
  }
  
  return data as T;
}

// export async function fetchVideoInfo(id: string): Promise<MovieVideoInfo | null> {
//   try {
//     const response = await fetchRequest<{ results: MovieVideoInfo[] }>(
//       ENDPOINT.MOVIES_VIDEO(id)

      
//     );
//     return response.results.find(
//       video => video.site === "YouTube" && video.type === "Trailer" && video.official
//     ) ?? null;
    
//   } catch (error) {
//     console.error("Error fetching video:", error);
//     return null;
//   }
 
// }



export async function fetchVideoInfo(id: string): Promise<MovieVideoInfo | null> {
  try {
    // First fetch movie details to ensure it exists
    await fetchRequest<MovieFull>(ENDPOINT.MOVIE_DETAILS(id));
    
    // Then fetch videos
    const response = await fetchRequest<MovieVideoResponse>(
      ENDPOINT.MOVIES_VIDEO(id)
    );
    
    return response.results.find(
      video => video.site === "YouTube" && video.type === "Trailer" && video.official
    ) ?? null;
  } catch (error) {
    console.error("Error fetching video:", error);
    return null;
  }
}
