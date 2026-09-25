// 7. 상태는 부모에서 관리하고 자식은 함수 props로 북마크 변경 요청하기
import { useState } from "react";

interface Movie {
  id: number;
  title: string;
  releaseDate: string;
  isBookmarked: boolean;
}

const initialMovies: Movie[] = [
  {
    id: 1,
    title: "오디세이",
    releaseDate: "2026.08.05",
    isBookmarked: true,
  },
  {
    id: 2,
    title: "토이 스토리 5",
    releaseDate: "2026.06.17",
    isBookmarked: false,
  },
];

interface MovieCardProps {
  movie: Movie;
  onToggleBookmark: (movieId: number) => void;
}
function MovieCard({ movie, onToggleBookmark }: MovieCardProps) {
  return (
    <article>
      <h2>{movie.title}</h2>
      <p>{movie.releaseDate}</p>
      <button aria-pressed={movie.isBookmarked} onClick={() => onToggleBookmark(movie.id)}>
        {movie.isBookmarked ? "북마크 해제" : "북마크 추가"}
      </button>
    </article>
  );
}

export default function App() {
  const [movies, setMovies] = useState(initialMovies);

  function handleToggleBookmark(movieId: number) {
    setMovies((currentMovies) =>
      currentMovies.map((movie) =>
        movie.id === movieId
          ? { ...movie, isBookmarked: !movie.isBookmarked }
          : movie,
      ),
    );
  }

  return (
    <main>
      <h1>영화 목록</h1>
      <ul>
        {movies.map((movie) => (
          <li key={movie.id}>
            <MovieCard movie={movie} onToggleBookmark={handleToggleBookmark} />
          </li>
        ))}
      </ul>
    </main>
  );
}