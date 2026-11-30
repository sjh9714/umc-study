# 3주차 FE

UMCine에 TanStack Router와 Tailwind CSS를 붙여 여러 화면으로 나눴습니다.

- 파일 기반 라우팅으로 목록, 검색, 상세 화면을 만들고 주소의 영화 ID와 검색어로 화면을 그립니다.
- 스타일은 Tailwind CSS로 옮겼고 모바일 너비도 확인했습니다.
- 상세에서 뒤로 가기를 누르면 오류가 나던 문제를 재현하고 고쳤습니다.
- `tests/`의 라우팅 테스트는 실제 브라우저로 화면 이동을 확인합니다.

![영화 상세](과제/미션/umcine/screenshots/detail.png)

## 실행

```bash
cd 과제/미션/umcine
pnpm install
pnpm dev    # http://127.0.0.1:5174
pnpm test
```
