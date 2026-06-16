import { getMovieById } from "@/lib/movies";
import { notFound } from "next/navigation";
import Link from "next/link";
import MoviePoster from "@/components/MoviePoster";

export default async function MovieDetail({
  params,
}: {
  params: Promise<{ id: string }>;
}) {
  const { id } = await params;
  const movie = getMovieById(Number(id));

  if (!movie) notFound();

  return (
    <div className="min-h-screen">
      <header className="border-b border-border/40 relative overflow-hidden">
        <div className="absolute inset-0 bg-[radial-gradient(ellipse_at_50%_-20%,rgba(201,168,76,0.06),transparent_70%)] pointer-events-none" />
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-5 relative">
          <Link
            href="/"
            className="inline-flex items-center gap-2 text-muted hover:text-accent transition-all duration-300 font-sans text-sm group"
          >
            <svg className="w-4 h-4 transition-transform duration-300 group-hover:-translate-x-1" fill="none" stroke="currentColor" viewBox="0 0 24 24">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.5} d="M15 19l-7-7 7-7" />
            </svg>
            Back to Archive
          </Link>
        </div>
      </header>

      <main className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8 py-10 sm:py-16">
        <div className="grid grid-cols-1 md:grid-cols-3 gap-10 lg:gap-14">
          <div className="md:col-span-1 animate-fade-in-scale">
            <MoviePoster src={movie.poster} alt={movie.title} fallback={movie.title.charAt(0)} />
          </div>

          <div className="md:col-span-2">
            <div className="animate-fade-in-up">
              <div className="flex flex-wrap items-center gap-3 mb-3">
                {movie.genre.map((g, i) => (
                  <span
                    key={g}
                    className="text-xs uppercase tracking-widest px-3 py-1 rounded-full bg-accent/10 text-accent border border-accent/20 font-sans"
                    style={{ animationDelay: `${0.15 + i * 0.1}s` }}
                  >
                    {g}
                  </span>
                ))}
              </div>

              <h1 className="font-display text-3xl sm:text-4xl lg:text-5xl font-bold leading-tight">
                {movie.title}
              </h1>

              {movie.originalTitle !== movie.title && (
                <p className="text-muted font-display italic text-lg mt-1">{movie.originalTitle}</p>
              )}

              <div className="flex flex-wrap items-center gap-x-6 gap-y-2 mt-5 text-sm font-sans">
                <span className="flex items-center gap-1.5 text-accent font-semibold">
                  <span className="text-base animate-pulse">★</span> {movie.rating.toFixed(1)}
                </span>
                <span className="text-muted">{movie.year}</span>
                <span className="text-muted">{movie.duration} min</span>
                <span className="text-muted">{movie.country}</span>
                <span className="text-muted">{movie.language}</span>
              </div>
            </div>

            <div className="mt-8 animate-fade-in-up animate-fade-in-delay-2">
              <h2 className="font-display text-xl font-semibold mb-2 text-accent">Synopsis</h2>
              <p className="text-muted leading-relaxed font-sans text-base">{movie.plot}</p>
            </div>

            <div className="mt-8 animate-fade-in-up animate-fade-in-delay-3">
              <h2 className="font-display text-xl font-semibold mb-2 text-accent">Director</h2>
              <p className="text-foreground font-sans text-base">{movie.director}</p>
            </div>

            <div className="mt-8 animate-fade-in-up animate-fade-in-delay-4">
              <h2 className="font-display text-xl font-semibold mb-2 text-accent">Cast</h2>
              <div className="flex flex-wrap gap-2">
                {movie.cast.map((actor, i) => (
                  <span
                    key={actor}
                    className="px-4 py-1.5 rounded-lg bg-card border border-border text-foreground text-sm font-sans hover:border-accent/30 hover:bg-card-hover transition-all duration-300 hover:-translate-y-0.5"
                  >
                    {actor}
                  </span>
                ))}
              </div>
            </div>
          </div>
        </div>
      </main>

      <footer className="border-t border-border/40 mt-20">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-6 text-center text-muted/50 text-xs font-sans tracking-wider uppercase">
          Cinema Archive &mdash; A tribute to the art of filmmaking
        </div>
      </footer>
    </div>
  );
}
