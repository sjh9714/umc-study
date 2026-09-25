// 4. 같은 컴포넌트에 서로 다른 영화 세 편 전달하기
import MovieCard from "../../스터디/src/components/movie-card";

export default function App() {
  return (
    <main>
      <MovieCard title="오디세이" releaseDate="2026.08.05" isBookmarked={true} />
      <MovieCard title="토이 스토리 5" releaseDate="2026.06.17" isBookmarked={false} />
      <MovieCard title="군체" releaseDate="2026.05.21" isBookmarked={false} />
    </main>
  );
}
