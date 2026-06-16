import { getAllMovies } from "@/lib/movies";
import MovieGrid from "@/components/MovieGrid";

export default function Home() {
  const movies = getAllMovies();

  return (
    <div className="min-h-screen">
      <header className="border-b border-border/40 relative overflow-hidden">
        <div className="absolute inset-0 bg-[radial-gradient(ellipse_at_50%_-20%,rgba(201,168,76,0.06),transparent_70%)] pointer-events-none" />
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-16 sm:py-24 lg:py-28 relative">
          <div className="text-center">
            <div className="animate-fade-in-scale">
              <span className="inline-block text-xs uppercase tracking-[0.3em] text-accent/80 font-sans mb-4">
                A Curated Collection
              </span>
            </div>
            <h1 className="font-display text-5xl sm:text-6xl lg:text-7xl font-bold tracking-tight animate-fade-in-up">
              Cinema
              <span className="text-accent"> Archive</span>
            </h1>
            <div className="gold-line max-w-[120px] mx-auto mt-4" />
            <p className="mt-5 text-muted text-base sm:text-lg font-sans max-w-lg mx-auto animate-fade-in animate-fade-in-delay-2 leading-relaxed">
              Extraordinary films that shaped the art of storytelling
            </p>
          </div>
        </div>
      </header>

      <main className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-10 sm:py-14">
        <MovieGrid movies={movies} />
      </main>

      <footer className="border-t border-border/40 mt-20">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-6 text-center text-muted/50 text-xs font-sans tracking-wider uppercase">
          Cinema Archive &mdash; A tribute to the art of filmmaking
        </div>
      </footer>
    </div>
  );
}
