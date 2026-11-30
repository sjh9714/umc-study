import { useEffect, useState } from "react";
import { createRoot } from "react-dom/client";
import { readBookmarkIds, saveBookmarkIds } from "./utils/bookmark-storage";

// 3: 북마크를 새로고침 뒤에도 유지하기
function App() {
  const [ids, setIds] = useState(readBookmarkIds);
  useEffect(() => { saveBookmarkIds(ids); }, [ids]);
  function toggle(id: number) {
    setIds(current => current.includes(id) ? current.filter(value => value !== id) : [...current, id]);
  }
  return <main style={{ maxWidth: 640, margin: "64px auto", fontFamily: "sans-serif", lineHeight: 1.8 }}>
    <h1>영화 북마크</h1>
    {[{ id: 2, title: "오디세이" }, { id: 7, title: "토이 스토리 5" }].map(movie =>
      <p key={movie.id}>{movie.title} <button type="button" aria-pressed={ids.includes(movie.id)} onClick={() => toggle(movie.id)}>{ids.includes(movie.id) ? "북마크 해제" : "북마크 추가"}</button></p>
    )}
    <output>{JSON.stringify(ids)}</output>
  </main>;
}
createRoot(document.getElementById("root")!).render(<App />);
