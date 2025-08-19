import React, { useRef, useEffect, useState } from "react";
import { fetchRequest } from "../common/api";
import type { MovieResponse, MovieShort } from "../common/api";
import { ChevronLeftIcon, ChevronRightIcon } from "@heroicons/react/24/outline";
import { ENDPOINT } from "../common/endpoints";
import PageIndicator from "../components/page-indicator";
import MovieCard from "../components/movie-card";

type RowProps = {
  endpoint: string;
  title: string;
};

const CARD_WIDTH = 200;

export default function ContentRow({ title, endpoint }: RowProps) {
  const [rowData, setRowData] = useState<MovieShort[]>([]);
  const [isLoading, setIsLoading] = useState(true);
  const [error, setError] = useState<string | null>(null);
  const [currentPage, setCurrentPage] = useState(0);
  const [pagesCount, setPagesCount] = useState(0);

  const sliderRef = useRef<HTMLDivElement>(null);
  const containerRef = useRef<HTMLDivElement>(null);
  const cardsPerPage = useRef(0);

  const disablePrev = currentPage === 0;
  const disableNext = currentPage + 1 === pagesCount;

  // Normalize title for background color
  const getBackgroundColor = () => {
    const lowerTitle = title.toLowerCase();
    if (lowerTitle.includes("popular")) return "bg-red-900/30"; // Netflix red vibe
    if (lowerTitle.includes("top rated")) return "bg-blue-900/30";
    if (lowerTitle.includes("new release")) return "bg-green-900/30";
    return "bg-gray-800/30"; // default
  };

  async function fetchRowData() {
    try {
      setIsLoading(true);
      setError(null);
      const response = await fetchRequest<MovieResponse>(endpoint);
      setRowData(response.Search || []);
    } catch (err) {
      setError(err instanceof Error ? err.message : "Failed to load data");
      console.error("Error fetching data:", err);
    } finally {
      setIsLoading(false);
    }
  }

  function calculatePages() {
    if (containerRef.current && rowData.length > 0) {
      const containerWidth = containerRef.current.clientWidth;
      cardsPerPage.current = Math.max(1, Math.floor(containerWidth / CARD_WIDTH));
      setPagesCount(Math.ceil(rowData.length / cardsPerPage.current));
    }
  }

  function getTranslateXValue() {
    if (cardsPerPage.current > 0) {
      return cardsPerPage.current * CARD_WIDTH * currentPage * -1;
    }
    return 0;
  }

  const onNextClick = () => {
    if (!disableNext) setCurrentPage((prev) => prev + 1);
  };
  const onPrevClick = () => {
    if (!disablePrev) setCurrentPage((prev) => prev - 1);
  };

  useEffect(() => {
    fetchRowData();
  }, [endpoint]);

  useEffect(() => {
    calculatePages();
    const handleResize = () => calculatePages();
    window.addEventListener("resize", handleResize);
    return () => window.removeEventListener("resize", handleResize);
  }, [rowData]);

  useEffect(() => {
    if (sliderRef.current) {
      sliderRef.current.style.transform = `translateX(${getTranslateXValue()}px)`;
    }
  }, [currentPage, rowData]);

  if (isLoading) {
    return (
      <section className={`mb-8 p-6 rounded-lg ${getBackgroundColor()}`}>
        <h2 className="text-xl font-bold mb-4">{title}</h2>
        <div className="flex space-x-4">
          {[...Array(5)].map((_, i) => (
            <div key={i} className="w-48 h-72 bg-gray-700 rounded animate-pulse"></div>
          ))}
        </div>
      </section>
    );
  }

  if (error || !rowData?.length) {
    return (
      <section className={`mb-8 p-6 rounded-lg ${getBackgroundColor()}`}>
        <h2 className="text-xl font-bold mb-4">{title}</h2>
        <div className="text-red-400">{error || "No data available"}</div>
      </section>
    );
  }

  return (
    <section className={`mb-8 p-6 rounded-lg relative group ${getBackgroundColor()}`}>
      <div className="flex justify-between items-center mb-4">
        <h2 className="text-xl font-bold">{title}</h2>
        {pagesCount > 1 && (
          <div className="flex space-x-2">
            <button
              onClick={onPrevClick}
              disabled={disablePrev}
              className={`p-1 rounded-full ${disablePrev ? "opacity-30 cursor-not-allowed" : "hover:bg-gray-700"}`}
              aria-label="Previous page"
            >
              <ChevronLeftIcon className="h-6 w-6" />
            </button>
            <button
              onClick={onNextClick}
              disabled={disableNext}
              className={`p-1 rounded-full ${disableNext ? "opacity-30 cursor-not-allowed" : "hover:bg-gray-700"}`}
              aria-label="Next page"
            >
              <ChevronRightIcon className="h-6 w-6" />
            </button>
          </div>
        )}
      </div>

      {pagesCount > 1 && (
        <PageIndicator pagesCount={pagesCount} currentPage={currentPage} className="mb-2" />
      )}

      <div className="relative overflow-hidden" ref={containerRef}>
        <div
          ref={sliderRef}
          className="flex space-x-4 transition-transform duration-300 ease-in-out"
          style={{ transform: `translateX(${getTranslateXValue()}px)` }}
        >
          {rowData.map((movie) => (
            <MovieCard
              key={movie.imdbID}
              poster_path={movie.Poster}
              id={movie.imdbID}
              title={movie.Title}
            />
          ))}
        </div>
      </div>
    </section>
  );
}
