import { useEffect, useState } from "react";
import { fetchRequest, fetchVideoInfo } from "../common/api";
import { ENDPOINT } from "../common/endpoints";
import { createImageURL } from "../common/utils";
import YouTube, { type YouTubeProps } from "react-youtube";

export interface Movie {
  Title: string;
  Poster: string;
  imdbID: string;
  Year: string;
  Plot?: string;
}

interface MovieResponse {
  Error?: string;
  Search: Movie[];
  totalResults: string;
  Response: string;
}

export default function Banner() {
  const [movies, setMovies] = useState<Movie[]>([]);
  const [currentIndex, setCurrentIndex] = useState(0);
  const [isLoading, setIsLoading] = useState(true);
  const [error, setError] = useState<string | null>(null);
  const [videoInfo, setVideoInfo] = useState<{ key: string } | null>(null);
  const [hidePoster, setHidePoster] = useState(false);

  const opts: YouTubeProps["opts"] = {
    width: "100%",
    height: "100%",
    playerVars: {
      autoplay: 1,
      mute: 1,
      playsinline: 1,
      modestbranding: 1,
      rel: 0,
      controls: 0,
    },
  };

  async function fetchPopularMovies() {
    try {
      setIsLoading(true);
      setError(null);
      
      const endpoint = ENDPOINT.MOVIES_POPULAR();
      const response = await fetchRequest<MovieResponse>(endpoint);
      
      if (response.Response === "False") {
        throw new Error(response.Error || "Failed to fetch movies");
      }

      const validMovies = response.Search.filter(movie => 
        movie.Poster && movie.Poster !== "N/A"
      );

      if (validMovies.length === 0) {
        setError("No movies with posters found");
      }
      
      setMovies(validMovies);
    } catch (err) {
      console.error("Fetch error:", err);
      setError(err instanceof Error ? err.message : "Failed to load movies");
    } finally {
      setIsLoading(false);
    }
  }

  async function loadVideoInfo(movieId: string) {
    try {
      const video = await fetchVideoInfo(movieId);
      if (video) {
        setVideoInfo(video);
        setHidePoster(true);
      } else {
        setHidePoster(false);
      }
    } catch (error) {
      console.error("Error loading video info:", error);
      setHidePoster(false);
    }
  }

  useEffect(() => {
    if (movies.length > 0) {
      loadVideoInfo(movies[currentIndex].imdbID);
    }
  }, [currentIndex, movies]);

  useEffect(() => {
    const interval = setInterval(() => {
      if (movies.length > 0) {
        setCurrentIndex(prevIndex => 
          prevIndex === movies.length - 1 ? 0 : prevIndex + 1
        );
      }
    }, 5000);

    return () => clearInterval(interval);
  }, [movies]);

  useEffect(() => {
    fetchPopularMovies();
  }, []);

  function onStateChange(event: { data: number }) {
    if (event.data === 0) {
      setHidePoster(false);
    }
  }

  if (isLoading) {
    return (
      <section className="relative h-[56.25vw] max-h-[800px] min-h-[400px] w-full bg-gray-800 animate-pulse">
        <div className="absolute bottom-0 left-0 right-0 p-8">
          <div className="h-12 w-1/2 bg-gray-700 rounded"></div>
        </div>
      </section>
    );
  }

  if (error) {
    return (
      <section className="relative h-[56.25vw] max-h-[800px] min-h-[400px] w-full bg-gray-800 flex items-center justify-center">
        <p className="text-white text-xl">{error}</p>
      </section>
    );
  }

  if (movies.length === 0) {
    return (
      <section className="relative h-[56.25vw] max-h-[800px] min-h-[400px] w-full bg-gray-800 flex items-center justify-center">
        <p className="text-white text-xl">No movies available</p>
      </section>
    );
  }

  const currentMovie = movies[currentIndex];

  return (
    <section className="relative h-[56.25vw] max-h-[700px] min-h-[400px] w-full overflow-hidden">
      {!hidePoster && (
        <img 
          src={currentMovie.Poster} 
          alt={currentMovie.Title}
          className="h-full w-full object-cover transition-opacity duration-1000"
          key={currentMovie.imdbID}
          onError={(e) => {
            (e.target as HTMLImageElement).src = "/placeholder-poster.jpg";
          }}
        />
      )}

      {videoInfo && (
        <YouTube
          videoId={videoInfo.key}
          id="banner-video"
          opts={opts}
          className={`absolute top-0 left-0 w-full h-full ${hidePoster ? 'block' : 'hidden'}`}
          onStateChange={onStateChange}
        />
      )}

      {/* Gradient overlay */}
      <div className="absolute bottom-0 left-0 right-0 h-2/3 bg-gradient-to-t from-black via-black/70 to-transparent" />

      {/* Movie info section */}
      <div className="absolute bottom-0 left-0 right-0 p-8 z-10">
        <div className="max-w-4xl mx-auto">
          <h2 className="text-4xl md:text-5xl lg:text-6xl font-bold text-white mb-2">
            {currentMovie.Title}
          </h2>
          <p className="text-gray-300 text-lg mb-4">{currentMovie.Year}</p>
          
          {currentMovie.Plot && (
            <p className="text-white text-lg mb-6 line-clamp-3">
              {currentMovie.Plot}
            </p>
          )}

          <div className="flex space-x-4">
            <button className="bg-white hover:bg-white/90 text-black px-8 py-3 rounded-lg flex items-center font-semibold text-lg transition-all duration-200">
              <span className="mr-2">▶</span> Play
            </button>
            <button className="bg-gray-600 hover:bg-gray-700 bg-opacity-70 text-white px-8 py-3 rounded-lg font-semibold text-lg transition-all duration-200">
              More Info
            </button>
          </div>
        </div>
      </div>

      {/* Indicators */}
      <div className="absolute bottom-8 left-1/2 transform -translate-x-1/2 flex space-x-2 z-10">
        {movies.map((_, index) => (
          <button
            key={index}
            onClick={() => setCurrentIndex(index)}
            className={`h-2.5 w-2.5 rounded-full transition-all duration-300 ${
              index === currentIndex ? 'bg-white w-8' : 'bg-gray-500 hover:bg-gray-400'
            }`}
            aria-label={`Go to slide ${index + 1}`}
          />
        ))}
      </div>
    </section>
  );
}