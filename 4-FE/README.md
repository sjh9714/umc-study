# 4주차 FE

Web Storage와 Zustand로 북마크를 새로고침해도 남게 했습니다.

- 북마크를 Zustand 스토어로 옮기고 `persist`로 localStorage에 저장합니다. 목록과 상세가 같은 상태를 봅니다.
- 선택 미션으로 카드 크기 설정도 저장합니다.
- `과제/미니 실습/`은 `useState`와 `useEffect`만으로 영화 두 편을 저장하고 복원하는 연습입니다. 저장된 JSON이 깨졌을 때도 처리합니다.
- `스터디/02-web-storage/`는 localStorage에 값을 저장, 읽기, 삭제해 보는 HTML입니다.

## 실행

```bash
cd 과제/미션/umcine
pnpm install
pnpm dev    # http://127.0.0.1:5175
pnpm test
```
