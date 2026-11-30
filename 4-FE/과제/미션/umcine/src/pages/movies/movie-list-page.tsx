import { useState } from "react";
import { movies } from "../../data/movies";
import { MovieGrid } from "../../components/movies/movie-grid";
import { Pagination } from "../../components/movies/pagination";
import { useDisplayStore } from "../../stores/display-store";

export function MovieListPage() {
  const [currentPage, setCurrentPage] = useState(1);
  const cardSize = useDisplayStore((state) => state.cardSize);
  const setCardSize = useDisplayStore((state) => state.setCardSize);
  return (
    <main className="mx-auto w-full max-w-[1360px] px-5 pt-8 pb-12 sm:px-10">
      <div className="mb-7 flex items-center justify-between gap-4">
        <h1 className="text-2xl font-bold">영화 목록</h1>
        <label className="flex items-center gap-2 text-sm">
          카드 크기
          <select
            value={cardSize}
            onChange={(event) =>
              setCardSize(event.target.value === "large" ? "large" : "normal")
            }
            className="rounded border border-slate-300 bg-white p-2"
          >
            <option value="normal">기본</option>
            <option value="large">크게</option>
          </select>
        </label>
      </div>
      <MovieGrid movies={movies} />
      <Pagination currentPage={currentPage} onPageChange={setCurrentPage} />
    </main>
  );
}
