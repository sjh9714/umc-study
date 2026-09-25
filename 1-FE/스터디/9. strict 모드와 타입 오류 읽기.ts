// 1-FE-9
{
  console.log("\n[9 · 예제 01 모든 분기에서 반환하기]");
  function createLevelMessage(currentLevel: number): string {
    if (currentLevel > 0) return "현재 " + currentLevel + "레벨이에요.";
    return "아직 시작하지 않았어요.";
  }
  console.log(createLevelMessage(1));
  console.log(createLevelMessage(0));
}

// 미니 실습: 오류 두 개 해결하기
// targetCount를 숫자로 수정하고 printGoal이 문자열을 반환하도록 수정
{
  type WeeklyGoal = { title: string; targetCount: number };
  // targetCount는 number가 필요한데 string인 "3"을 넣었으므로 숫자 3으로 수정했다.
  const weeklyGoal: WeeklyGoal = { title: "TypeScript 예제 연습", targetCount: 3 };

  // 기존 코드는 console.log만 호출해 값을 반환하지 않았다.
  // : string을 명시하면 문자열 반환을 빠뜨린 실수를 검사할 수 있으므로 return을 추가했다.
  function printGoal(goal: WeeklyGoal): string {
    return `${goal.title}: ${goal.targetCount}회`;
  }
  console.log(printGoal(weeklyGoal));
}


export {};
