// 5. 영화 세 편을 렌더링하고 빈 배열이면 안내 문구만 표시하기
interface Movie {
  id: number;
  title: string;
  releaseDate: string;
}

const movies: Movie[] = [
  { id: 1, title: "오디세이", releaseDate: "2026.08.05" },
  { id: 2, title: "토이 스토리 5", releaseDate: "2026.06.17" },
  { id: 3, title: "군체", releaseDate: "2026.05.21" },
];

export default function App() {
  return (
    <main>
      <h1>영화 목록</h1>
      {movies.length === 0 ? (
        <p>표시할 영화가 없어요.</p>
      ) : (
        <ul>
          {movies.map((movie) => (
            <li key={movie.id}>
              {movie.title} - {movie.releaseDate}
            </li>
          ))}
        </ul>
      )}
    </main>
  );
}