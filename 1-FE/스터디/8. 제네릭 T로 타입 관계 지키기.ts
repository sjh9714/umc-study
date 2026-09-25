// 1-FE-8
{
  console.log("\n[8 · 예제 01 keepValue]");
  function keepValue<T>(value: T) {
    return value;
  }

  const studentName = keepValue<string>("광수");
  const currentLevel = keepValue<number>(1);
  const isCompleted = keepValue(false);
  console.log(studentName, currentLevel, isCompleted);
}

{
  console.log("\n[8 · 예제 02 createBox]");
  function createBox<T>(value: T) {
    return { value };
  }

  const nameBox = createBox("광수");
  const scoreBox = createBox(100);

  console.log(nameBox.value);
  console.log(scoreBox.value);
}

{
  console.log("\n[8 · 예제 03 추가: extends 제약]");
  type NamedMember = {
    name: string;
  };

  function getMemberName<T extends NamedMember>(member: T) {
    return member.name;
  }
  console.log(getMemberName({ name: "광수", level: 1 }));
}

// 미니 실습: createBox<T> 사용하기
// createBox<T>에 문자열·숫자·회원 객체를 전달하고 value의 추론 타입 확인
{
  // 반환 타입은 { value: T }로 추론되어 입력 타입이 결과에 이어진다.
  function createBox<T>(value: T) {
    return { value };
  }
  const nameBox = createBox("광수");
  const weekBox = createBox(1);
  const memberBox = createBox({ name: "지수", level: 1 });
  console.log(nameBox.value); // 추론: string
  console.log(weekBox.value); // 추론: number
  console.log(memberBox.value); // 추론: { name: string; level: number }
}

export {};
