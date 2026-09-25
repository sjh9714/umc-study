// 숫자 1을 전달해 타입 오류 수정
{
  function introduceStudent(studentName: string, currentLevel: number) {
    return studentName + " 님은 현재 " + currentLevel + "레벨이에요.";
  }

  console.log(introduceStudent("광수", 1));
}

export {};
