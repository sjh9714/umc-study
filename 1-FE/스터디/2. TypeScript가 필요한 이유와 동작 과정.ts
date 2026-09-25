// 1-FE-2
{
  console.log("\n[2 · JavaScript 값 변환]");
  console.log(80 + "10");
}

{
  console.log("\n[2 · 예제 01 타입으로 숫자 덧셈 지키기]");
  function addScore(currentScore: number, bonusScore: number) {
    return currentScore + bonusScore;
  }

  console.log(addScore(80, 10));
}

{
  console.log("\n[2 · 예제 02 컴파일 후 타입 제거]");
  const currentLevel: number = 1;
  console.log("현재 레벨: " + currentLevel);
}

{
  console.log("\n[2 · 런타임 오류]");
  try {
    const memberNames = ["광수"];
    console.log(memberNames[5].toUpperCase());
  } catch (error) {
    console.log("재현:", error instanceof Error ? error.message : error);
  }
  const memberNames = ["광수"];
  const member = memberNames[5];
  console.log("수정:", member ? member.toUpperCase() : "해당 회원이 없습니다.");
}

// 미니 실습: 컴파일 오류와 런타임 오류 구분하기
// 숫자 매개변수에 전달한 "1"을 1로 수정하고 컴파일 오류와 런타임 오류 비교
// 기대한 타입은 number, 전달한 "1"은 string이므로 실행 전 타입 검사에서 오류가 발생한다.
// 이 오류는 실행 전에 발견되지만, 배열에서 없는 값을 꺼내 메서드를 호출한 예제는 실행 중에 오류가 난다.
{
  function introduceStudent(studentName: string, currentLevel: number) {
    return studentName + " 님은 현재 " + currentLevel + "레벨이에요.";
  }
  console.log(introduceStudent("광수", 1));
}

export {};
