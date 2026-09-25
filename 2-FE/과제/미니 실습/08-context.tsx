// 8. focus/break 상태를 Context로 전달하기
import { createContext, useContext, useState } from "react";
type StudyMode = "focus" | "break";
const StudyModeContext = createContext<StudyMode>("focus");
function StudyModeStatus() {
  const mode = useContext(StudyModeContext);
  return <p>현재 학습 모드: {mode}</p>;
}
export default function App() {
  const [mode, setMode] = useState<StudyMode>("focus");
  return (
    <StudyModeContext value={mode}>
      <StudyModeStatus />
      <button onClick={() => setMode((current) => current === "focus" ? "break" : "focus")}>학습 모드 바꾸기</button>
    </StudyModeContext>
  );
}
