import { Movie } from "@/types/movie";
import { homedir } from "os";
import { readFileSync } from "fs";
import { join } from "path";

const JSON_PATH = join(homedir(), "Downloads", "movies.json");

let cached: Movie[] | null = null;

export function getAllMovies(): Movie[] {
  if (cached) return cached;
  const raw = readFileSync(JSON_PATH, "utf-8");
  cached = JSON.parse(raw) as Movie[];
  return cached;
}

export function getMovieById(id: number): Movie | undefined {
  return getAllMovies().find((m) => m.id === id);
}

export function searchMovies(query: string): Movie[] {
  const q = query.toLowerCase().trim();
  if (!q) return getAllMovies();
  return getAllMovies().filter(
    (m) =>
      m.title.toLowerCase().includes(q) ||
      m.director.toLowerCase().includes(q) ||
      m.genre.some((g) => g.toLowerCase().includes(q))
  );
}
