// 1-FE-3
{
  console.log("\n[3 · 예제 01 원시 타입]");
  let studentName = "광수";
  let currentLevel = 1;
  let isCompleted = false;

  console.log(studentName, currentLevel, isCompleted);
}

{
  console.log("\n[3 · 예제 02 객체 참조]");
  const firstMember = { name: "광수" };
  const secondMember = { name: "광수" };
  const sameMember = firstMember;

  console.log(firstMember === secondMember);
  console.log(firstMember === sameMember);
}

{
  console.log("\n[3 · 예제 03 const 객체의 속성]");
  const studyMember = { name: "광수" };

  studyMember.name = "지수";

  console.log(studyMember.name);

  // studyMember = { name: "현우" };
}

{
  console.log("\n[3 · 예제 04 타입 표기]");
  let assignmentScore: number;
  assignmentScore = 90;
  console.log(assignmentScore);
}

{
  console.log("\n[3 · 예제 05 타입 추론]");
  let courseName = "TypeScript";
  let lessonCount = 8;
  console.log(courseName, lessonCount);
}

{
  console.log("\n[3 · 예제 06 배열 타입]");
  const studentNames: string[] = ["광수", "지수", "현우"];
  const weeklyScores: number[] = [80, 90, 100];

  studentNames.push("수빈");
  console.log(studentNames.join(", "));
  console.log(weeklyScores.join(", "));
}

{
  console.log("\n[3 · 예제 07 추가: 튜플]");
  const studentRecord: [string, number] = ["광수", 1];
  console.log(studentRecord[0], studentRecord[1]);
}

// 미니 실습: 값의 종류와 추론 확인하기
// 이름·주차·완료 여부의 타입 추론, 문자열 배열, 같은 내용의 객체를 ===로 비교
{
  let studentName = "광수"; // 추론: string
  let currentWeek = 1; // 추론: number
  let isCompleted = true; // 추론: boolean
  const skills: string[] = ["HTML", "CSS", "TypeScript"];
  // string[]에는 문자열만 넣을 수 있다. 숫자 123을 넣으면 number여서 타입 오류가 난다.
  skills.push("JavaScript");

  const firstMember = { name: "광수" };
  const secondMember = { name: "광수" };
  console.log(studentName, currentWeek, isCompleted);
  console.log(skills);
  // 예상·실제 결과: false. 내용이 같아도 별도로 만든 객체는 서로 다른 참조를 가진다.
  console.log(firstMember === secondMember);
}

export {};
