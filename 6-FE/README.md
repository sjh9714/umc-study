# 6주차 FE

서버 데이터 조회를 TanStack Query로 바꿨습니다.

- 목록, 검색, 상세를 `useQuery`로 옮기고 쿼리 키를 페이지 번호와 검색어 기준으로 나눴습니다.
- `staleTime`은 목록 1분, 상세 30초로 두었습니다. 이미 본 페이지로 돌아가면 요청을 다시 보내지 않습니다.
- 4xx 응답은 재시도하지 않게 했습니다. 없는 영화 번호에서 재시도 때문에 404 문구가 7초 넘게 늦게 뜨던 문제를 고쳤습니다.
- 개발 중에는 Query Devtools로 캐시 상태를 확인했습니다.

![Query Devtools](../docs/images/week-06-fe.png)

## 실행

```bash
cd 과제/미션/umcine
cp .env.example .env.local   # TMDB 읽기 토큰 입력
pnpm install
pnpm dev    # http://localhost:5173
pnpm test
```
