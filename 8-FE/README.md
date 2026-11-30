# 8주차 FE

로그인과 평점, 즐겨찾기를 서버와 연결했습니다.

- 회원가입과 로그인은 `useMutation`으로 보냅니다. 토큰은 Zustand `persist`로 저장하고, 401을 받으면 비웁니다.
- `/my`, `/my/edit`는 보호된 레이아웃 아래로 옮겨서 로그인하지 않으면 `/login`으로 보냅니다.
- 상세 화면에서 내 평점을 등록, 수정, 삭제합니다. 응답으로 받은 값은 `setQueryData`로 캐시에 바로 반영합니다.
- 즐겨찾기를 로컬 저장소에서 서버 API로 바꾸고, 바뀌면 `invalidateQueries`로 목록을 다시 받습니다.

![상세 화면 내 평점](../docs/images/week-08-fe.png)

## 실행

```bash
cd 과제/미션/umcine
cp .env.example .env.local   # TMDB 읽기 토큰, BE 주소 입력
pnpm install
pnpm dev    # http://localhost:5173
pnpm test
```
