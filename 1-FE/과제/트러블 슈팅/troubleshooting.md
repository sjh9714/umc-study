# ⚡ 트러블 슈팅

## ⚡ 이슈 No.1

**`이슈`**

👉 숫자를 받는 `introduceStudent()`에 문자열 `"1"`을 전달하자 타입 오류가 발생했다.

```text
TS2345: Argument of type 'string' is not assignable to parameter of type 'number'.
```

**`원인`**

👉 매개변수 `currentLevel`의 타입은 `number`인데 전달한 값의 타입은 `string`이었다.

**`해결`**

👉 `introduceStudent("광수", 1)`로 수정했다. 타입 오류가 사라지고 소개 문구가 출력됐다.

**`배운 점`**

👉 타입 오류는 실행 전에 발견된다. 기대한 타입과 실제 전달한 타입을 비교하면 수정할 위치를 찾기 쉽다.

**`참고 레퍼런스`**

- [TypeScript Handbook — 매개변수 타입](https://www.typescriptlang.org/docs/handbook/2/everyday-types.html#parameter-type-annotations)
