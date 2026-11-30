import type { TmdbMovieListItem } from "../../api/movies/models";
import { MovieCard } from "./movie-card";
import { useDisplayStore } from "../../stores/display-store";
import { cn } from "../../utils/cn";

export function MovieGrid({ movies }: { movies: TmdbMovieListItem[] }) {
  const cardSize = useDisplayStore((state) => state.cardSize);
  return (
    <section
      aria-label="영화 목록"
      className={cn(
        "grid grid-cols-1 gap-x-5 gap-y-8 sm:grid-cols-2",
        cardSize === "large"
          ? "lg:grid-cols-3"
          : "lg:grid-cols-3 xl:grid-cols-5",
      )}
    >
      {movies.map((movie) => (
        <MovieCard key={movie.id} movie={movie} />
      ))}
    </section>
  );
}
