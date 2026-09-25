import { useState } from "react";
import Study0 from "./01-setup";
import Mini0 from "../../과제/미니 실습/01-setup";
import Study1 from "./02-jsx";
import Mini1 from "../../과제/미니 실습/02-jsx";
import Study2 from "./03-components";
import Mini2 from "../../과제/미니 실습/03-components";
import Study3 from "./04-props";
import Mini3 from "../../과제/미니 실습/04-props";
import Study4 from "./05-rendering";
import Mini4 from "../../과제/미니 실습/05-rendering";
import Study5 from "./06-state";
import Mini5 from "../../과제/미니 실습/06-state";
import Study6 from "./07-array-state";
import Mini6 from "../../과제/미니 실습/07-array-state";
import Study7 from "./08-context";
import Mini7 from "../../과제/미니 실습/08-context";

const lessons = [
  { title: "1. React 실습 환경", study: Study0, mini: Mini0 },
  { title: "2. JSX와 TSX", study: Study1, mini: Mini1 },
  { title: "3. 컴포넌트 관계", study: Study2, mini: Mini2 },
  { title: "4. props", study: Study3, mini: Mini3 },
  { title: "5. 조건부·목록 렌더링", study: Study4, mini: Mini4 },
  { title: "6. 이벤트와 useState", study: Study5, mini: Mini5 },
  { title: "7. 배열 상태와 공유", study: Study6, mini: Mini6 },
  { title: "8. Context", study: Study7, mini: Mini7 },
];

export default function App() {
  const [lessonIndex, setLessonIndex] = useState(0);
  const [isMini, setIsMini] = useState(false);
  const lesson = lessons[lessonIndex]!;
  const Example = isMini ? lesson.mini : lesson.study;
  return (
    <>
      <nav aria-label="실습 선택">
        <label>단원 <select value={lessonIndex} onChange={(event) => setLessonIndex(Number(event.target.value))}>
          {lessons.map((item, index) => <option key={item.title} value={index}>{item.title}</option>)}
        </select></label>
        <button aria-pressed={!isMini} onClick={() => setIsMini(false)}>스터디</button>
        <button aria-pressed={isMini} onClick={() => setIsMini(true)}>미니 실습</button>
      </nav>
      <section className="example" aria-label={lesson.title}>
        <Example key={`${lessonIndex}-${isMini}`} />
      </section>
    </>
  );
}
