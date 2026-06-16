"use client";

import { useState } from "react";
import { Movie } from "@/types/movie";
import SearchBar from "./SearchBar";
import MovieCard from "./MovieCard";

interface MovieGridProps {
  movies: Movie[];
}

export default function MovieGrid({ movies }: MovieGridProps) {
  const [filtered, setFiltered] = useState(movies);

  const handleSearch = (query: string) => {
    const q = query.toLowerCase().trim();
    if (!q) {
      setFiltered(movies);
      return;
    }
    setFiltered(
      movies.filter(
        (m) =>
          m.title.toLowerCase().includes(q) ||
          m.director.toLowerCase().includes(q) ||
          m.genre.some((g) => g.toLowerCase().includes(q))
      )
    );
  };

  return (
    <>
      <SearchBar onSearch={handleSearch} />

      <div className="mt-12">
        {filtered.length === 0 ? (
          <div className="text-center py-20 animate-fade-in animate-fade-in-delay-3">
            <p className="text-muted text-lg font-display italic">No films found</p>
            <p className="text-muted/60 text-sm mt-2 font-sans">Try a different search term</p>
          </div>
        ) : (
          <>
            <p className="text-muted/60 text-sm mb-6 font-sans animate-fade-in animate-fade-in-delay-2">
              {filtered.length} {filtered.length === 1 ? "film" : "films"} found
            </p>
            <div className="grid grid-cols-2 sm:grid-cols-3 md:grid-cols-4 lg:grid-cols-5 gap-4 sm:gap-5">
              {filtered.map((movie, i) => (
                <MovieCard key={movie.id} movie={movie} index={i} />
              ))}
            </div>
          </>
        )}
      </div>
    </>
  );
}
