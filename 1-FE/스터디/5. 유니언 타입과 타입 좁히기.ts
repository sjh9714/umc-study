// 1-FE-5
{
  console.log("\n[5 · 예제 01 유니언]");
  function printMemberId(memberId: string | number) {
    console.log(memberId);
  }

  printMemberId("member-01");
  printMemberId(1);
}

{
  console.log("\n[5 · 예제 02 typeof]");
  function formatMemberId(memberId: string | number) {
    if (typeof memberId === "string") {
      return memberId.toUpperCase();
    }

    return "MEMBER-" + memberId;
  }
  console.log(formatMemberId("member-01"));
  console.log(formatMemberId(1));
}

{
  console.log("\n[5 · 예제 03 리터럴 타입]");
  type MemberRole = "leader" | "member";
  type AttendanceStatus = "present" | "late" | "absent";

  const gwangsooRole: MemberRole = "leader";
  const todayStatus: AttendanceStatus = "present";
  console.log(gwangsooRole, todayStatus);
}

{
  console.log("\n[5 · 예제 04 추가: 판별 유니언]");
  type StudyResult =
    | { status: "success"; completedCount: number }
    | { status: "error"; message: string };

  function printStudyResult(result: StudyResult) {
    if (result.status === "success") {
      console.log("완료한 과제: " + result.completedCount);
      return;
    }

    console.log("오류: " + result.message);
  }
  printStudyResult({ status: "success", completedCount: 3 });
  printStudyResult({ status: "error", message: "다시 확인해 주세요." });
}

// 미니 실습: 회원 역할에 따라 문구 바꾸기
// leader/member에 따라 안내 문구 반환
{
  type MemberRole = "leader" | "member";

  // "guest"는 허용된 두 역할에 없으므로 전달하면 타입 오류가 난다.
  function describeRole(role: MemberRole): string {
    if (role === "leader") return "스터디를 이끌어요.";
    return "스터디에 참여해요.";
  }
  console.log(describeRole("leader"));
  console.log(describeRole("member"));
}

export {};
