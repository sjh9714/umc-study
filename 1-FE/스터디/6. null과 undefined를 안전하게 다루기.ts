// 1-FE-6
{
  console.log("\n[6 · 예제 01 없는 값]");
  type StudyMember = {
    name: string;
    githubId?: string;
  };

  const members: StudyMember[] = [
    { name: "광수", githubId: "gwangsoo" },
    { name: "지수" },
  ];

  let selectedMember: StudyMember | null = null;
  const foundMember = members.find((member) => member.name === "현우");

  console.log(selectedMember);
  console.log(foundMember);
}

{
  console.log("\n[6 · 예제 02 null과 undefined 비교]");
  type StudyMember = { name: string; githubId?: string };
  const members: StudyMember[] = [
    { name: "광수", githubId: "gwangsoo" },
    { name: "지수" },
  ];
  let selectedMember: StudyMember | null = null;
  const foundMember = members.find((member) => member.name === "현우");
  console.log(selectedMember, foundMember);
}

{
  console.log("\n[6 · 예제 03 truthy와 falsy]");
  console.log(Boolean(false));
  console.log(Boolean(0));
  console.log(Boolean(""));
  console.log(Boolean("false"));
  console.log(Boolean([]));
  console.log(Boolean({}));
}

{
  console.log("\n[6 · 예제 04 조건문으로 보호]");
  type StudyMember = { name: string; githubId?: string };
  const members: StudyMember[] = [
    { name: "광수", githubId: "gwangsoo" },
    { name: "지수" },
  ];
  const foundMember = members.find((member) => member.name === "현우");
  if (foundMember) {
    console.log(foundMember.name);
  } else {
    console.log("회원을 찾지 못했어요.");
  }
}

{
  console.log("\n[6 · 예제 05 옵셔널 체이닝]");
  type StudyMember = { name: string; githubId?: string };
  const members: StudyMember[] = [
    { name: "광수", githubId: "gwangsoo" },
    { name: "지수" },
  ];
  const foundMember = members.find((member) => member.name === "현우");
  const githubId = foundMember?.githubId;
  console.log(githubId);
}

{
  console.log("\n[6 · 예제 06 ??와 || 비교]");
  const studyHour: number | undefined = 0;

  console.log(studyHour || 1);
  console.log(studyHour ?? 1);

  const nickname: string | null = "";

  console.log(nickname || "닉네임 없음");
  console.log(nickname ?? "닉네임 없음");
}

{
  console.log("\n[6 · 예제 07 GitHub 기본값]");
  type StudyMember = { name: string; githubId?: string };
  const members: StudyMember[] = [
    { name: "광수", githubId: "gwangsoo" },
    { name: "지수" },
  ];
  const foundMember = members.find((member) => member.name === "현우");
  const displayGithubId = foundMember?.githubId ?? "등록되지 않음";
  console.log(displayGithubId);
}

// 미니 실습: 값이 없는 경우와 기본값 비교하기
// 없는 회원(undefined)과 미선택(null)을 구분하고, 회원이 있을 때만 이름 출력
{
  type StudyMember = { name: string; githubId?: string };
  const members: StudyMember[] = [
    { name: "광수", githubId: "gwangsoo" },
    { name: "지수" },
  ];
  const foundMember = members.find((member) => member.name === "현우");
  let selectedMember: StudyMember | null = null;
  console.log(foundMember);
  console.log(selectedMember);

  selectedMember = members.find((member) => member.name === "광수") ?? null;
  if (selectedMember) console.log(selectedMember.name);
  if (foundMember) console.log(foundMember.name);

  // 0일 때 ||와 ?? 비교, GitHub 아이디가 없으면 ?.와 ??로 "등록되지 않음" 출력
  const studyHour: number | undefined = 0;
  console.log(studyHour || 1); // 0을 거짓으로 취급해 기본값 1 사용
  console.log(studyHour ?? 1); // null·undefined가 아니므로 0 유지
  const memberWithoutGithub = members.find((member) => member.name === "지수");
  console.log(memberWithoutGithub?.githubId ?? "등록되지 않음");
}

export {};
