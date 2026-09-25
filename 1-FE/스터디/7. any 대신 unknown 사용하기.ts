// 1-FE-7
{
  function printNickname(nickname: unknown) {
    if (typeof nickname === "string") {
      console.log(nickname.toUpperCase());
      return;
    }

    console.log("닉네임은 문자열이어야 해요.");
  }

  printNickname("gwangsoo");
  printNickname(123);
}

// 미니 실습: unknown 값 구분하기
// unknown 값을 숫자·문자열·그 밖의 값으로 구분하고 반환 타입(string) 추론 확인
{
  // 모든 분기에서 문자열을 반환하므로 반환 타입은 string으로 추론된다.
  function formatStudyWeek(value: unknown) {
    if (typeof value === "number") return `현재 ${value}주차예요.`;
    if (typeof value === "string") return `입력한 주차: ${value}`;
    return "주차를 확인할 수 없어요.";
  }
  for (const value of [1, "2", null]) console.log(formatStudyWeek(value));
}

export {};
