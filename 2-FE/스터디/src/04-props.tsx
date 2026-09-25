// 4-1, 4-4
import MovieCard from "./components/movie-card";

export default function App() {
  return (
    <main>
      <MovieCard
        title="오디세이"
        releaseDate="2026.08.05"
        isBookmarked={true}
      />
      <MovieCard
        title="토이 스토리 5"
        releaseDate="2026.06.17"
        isBookmarked={false}
      />
    </main>
  );
}