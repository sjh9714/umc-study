// 8-2
import { createContext, use, useContext, useState } from "react";

type Theme = "light" | "dark";

const ThemeContext = createContext<Theme>("light");

function ThemeStatus() {
  const theme = useContext(ThemeContext);

  return <p>현재 테마: {theme}</p>;
}

// 8-2: use(Context)
function ThemeStatusWithUse() {
  const theme = use(ThemeContext);
  return <p>use로 읽은 테마: {theme}</p>;
}

export default function App() {
  const [theme, setTheme] = useState<Theme>("light");

  function handleToggleTheme() {
    setTheme((currentTheme) =>
      currentTheme === "light" ? "dark" : "light",
    );
  }

  return (
    <ThemeContext value={theme}>
      <ThemeStatus />
      <ThemeStatusWithUse />
      <button onClick={handleToggleTheme}>
        테마 바꾸기
      </button>
    </ThemeContext>
  );
}