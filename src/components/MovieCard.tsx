"use client";

import { Movie } from "@/types/movie";
import Link from "next/link";
import { useState, useRef } from "react";

export default function MovieCard({ movie, index }: { movie: Movie; index: number }) {
  const [imgErr, setImgErr] = useState(false);
  const cardRef = useRef<HTMLDivElement>(null);

  const handleMouseMove = (e: React.MouseEvent<HTMLDivElement>) => {
    const el = cardRef.current;
    if (!el) return;
    const rect = el.getBoundingClientRect();
    const x = e.clientX - rect.left;
    const y = e.clientY - rect.top;
    const cx = rect.width / 2;
    const cy = rect.height / 2;
    const rotX = ((y - cy) / cy) * -8;
    const rotY = ((x - cx) / cx) * 8;
    el.style.transform = `perspective(600px) rotateX(${rotX}deg) rotateY(${rotY}deg) scale3d(1.02,1.02,1.02)`;
  };

  const handleMouseLeave = () => {
    const el = cardRef.current;
    if (!el) return;
    el.style.transform = "perspective(600px) rotateX(0deg) rotateY(0deg) scale3d(1,1,1)";
  };

  return (
    <Link
      href={`/movies/${movie.id}`}
      className="group block rounded-xl overflow-hidden transition-all duration-500 hover:shadow-[0_0_40px_-8px_rgba(201,168,76,0.2)] animate-fade-in"
      style={{ animationDelay: `${index * 0.05}s` }}
    >
      <div
        ref={cardRef}
        onMouseMove={handleMouseMove}
        onMouseLeave={handleMouseLeave}
        className="aspect-[2/3] bg-zinc-900 relative overflow-hidden rounded-xl border border-border transition-all duration-300 ease-out"
        style={{ transformStyle: "preserve-3d" }}
      >
        <div className="absolute inset-0 bg-gradient-to-br from-accent/5 to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-500 z-30 pointer-events-none" />

        {!imgErr && movie.poster ? (
          <img
            src={movie.poster}
            alt={movie.title}
            className="absolute inset-0 w-full h-full object-cover transition-transform duration-700 group-hover:scale-110"
            style={{ transformStyle: "preserve-3d" }}
            onError={() => setImgErr(true)}
            loading="lazy"
          />
        ) : (
          <div className="absolute inset-0 flex items-center justify-center text-6xl font-display font-bold text-zinc-700 select-none">
            {movie.title.charAt(0)}
          </div>
        )}

        <div className="absolute inset-0 bg-gradient-to-t from-black/90 via-black/20 to-transparent z-10" />

        <div className="absolute bottom-0 left-0 right-0 z-20 p-4">
          <div className="flex items-center gap-2 mb-1">
            <span className="text-accent text-sm font-semibold">★ {movie.rating.toFixed(1)}</span>
            <span className="text-muted text-xs">| {movie.year}</span>
          </div>
          <h3 className="font-display text-lg font-semibold text-foreground leading-tight group-hover:text-accent transition-colors duration-300">
            {movie.title}
          </h3>
        </div>

        <div className="absolute top-3 right-3 z-20 flex flex-wrap gap-1 justify-end">
          {movie.genre.slice(0, 2).map((g) => (
            <span
              key={g}
              className="text-[10px] uppercase tracking-wider px-2 py-0.5 rounded-full bg-black/60 backdrop-blur-sm text-muted border border-border/50"
            >
              {g}
            </span>
          ))}
        </div>
      </div>
    </Link>
  );
}
