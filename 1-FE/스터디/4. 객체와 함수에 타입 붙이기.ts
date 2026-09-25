// 1-FE-4
{
  console.log("\n[4 · 예제 01 객체 모양]");
  const student: {
    name: string;
    level: number;
    isCompleted: boolean;
  } = {
    name: "광수",
    level: 1,
    isCompleted: false,
  };
  console.log(student.name, student.level, student.isCompleted);
}

{
  console.log("\n[4 · 예제 02 type과 선택 속성]");
  type Student = {
    name: string;
    level: number;
    isCompleted: boolean;
    githubId?: string;
  };

  const gwangsoo: Student = {
    name: "광수",
    level: 1,
    isCompleted: false,
  };
  console.log(gwangsoo.name, gwangsoo.githubId ?? "미등록");
}

{
  console.log("\n[4 · 예제 03 매개변수와 반환 타입]");
  function createGreeting(studentName: string) {
    return "안녕하세요, " + studentName + " 님!";
  }

  const greetingMessage = createGreeting("광수");
  console.log(greetingMessage);
}

{
  console.log("\n[4 · 예제 04 void]");
  function printGreeting(studentName: string) {
    console.log("반가워요, " + studentName + " 님!");
  }
  const result = printGreeting("광수");
  console.log(result);
}

{
  console.log("\n[4 · 예제 05 화살표 함수]");
  const calculateTotalScore = (
    assignmentScore: number,
    attendanceScore: number
  ) => {
    return assignmentScore + attendanceScore;
  };
  console.log(calculateTotalScore(80, 20));
}

{
  console.log("\n[4 · 예제 06 추가: 교차 타입]");
  type MemberProfile = {
    name: string;
  };

  type GithubProfile = {
    githubId: string;
  };

  type MemberWithGithub = MemberProfile & GithubProfile;

  const gwangsooProfile: MemberWithGithub = {
    name: "광수",
    githubId: "gwangsoo",
  };

  console.log(gwangsooProfile.name, gwangsooProfile.githubId);
}

{
  console.log("\n[4 · 예제 07 추가: interface 선언 병합]");
  type StudentName = string;

  interface StudyMember {
    name: StudentName;
  }

  interface StudyMember {
    level: number;
  }

  const member: StudyMember = {
    name: "광수",
    level: 1,
  };
  console.log(member.name, member.level);
}

// 미니 실습: 오류를 고쳐 회원 카드 만들기
// level을 숫자로 수정하고 isLeader 추가. 실행 결과와 반환 타입(string) 확인
{
  type StudyMember = {
    name: string;
    level: number;
    isLeader: boolean;
  };
  // level의 "1"을 숫자 1로 고친 뒤, 누락된 필수 속성 isLeader를 추가했다.
  const member: StudyMember = { name: "광수", level: 1, isLeader: true };

  // 문자열을 반환하므로 반환 타입은 string으로 추론된다.
  function createMemberCard(studyMember: StudyMember) {
    return studyMember.name + " 님, " + studyMember.level + "레벨";
  }
  console.log(createMemberCard(member));
}

export {};
