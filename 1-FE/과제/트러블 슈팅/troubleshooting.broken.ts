// number 매개변수에 문자열을 전달한 오류 재현
{
  function introduceStudent(studentName: string, currentLevel: number) {
    return studentName + " 님은 현재 " + currentLevel + "레벨이에요.";
  }

  introduceStudent("광수", "1");
}

export {};
