// 6. 0~5 범위의 카운터와 초기화 버튼
import { useState } from "react";
export default function App() {
  const [count, setCount] = useState(0);
  return (
    <main>
      <h1>카운터</h1>
      <p>현재 값: {count}</p>
      <button disabled={count === 5} onClick={() => setCount((current) => Math.min(5, current + 1))}>+1</button>
      <button disabled={count === 0} onClick={() => setCount((current) => Math.max(0, current - 1))}>-1</button>
      <button onClick={() => setCount(0)}>초기화</button>
    </main>
  );
}
