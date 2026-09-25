// 6-1, 6-2
import { useState } from "react";

export default function App() {
  const [count, setCount] = useState(0);

  return (
    <main>
      <button onClick={() => console.log("버튼을 클릭했어요.")}>클릭하기</button>
      <h1>카운터</h1>
      <p>현재 값: {count}</p>
      <button onClick={() => setCount((current) => current + 1)}>
        +1
      </button>
      <button onClick={() => setCount((current) => current - 1)}>
        -1
      </button>
      <button onClick={() => setCount(0)}>
        초기화
      </button>
    </main>
  );
}